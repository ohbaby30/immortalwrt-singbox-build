// GitHub ignores target_commitish when the tag already exists. Never move a tag.
async function checkRelease({github, context, tag, published = false}) {
  const {repo, sha} = context;
  const branch = context.payload.repository.default_branch;
  if (!branch || !tag || !/^[0-9a-f]{40}$/.test(sha)) {
    throw new Error('Missing release branch, tag or build commit');
  }

  const git = github.rest.git;
  const head = (await git.getRef({...repo, ref: `heads/${branch}`})).data.object;
  if (head.type !== 'commit' || head.sha !== sha) {
    throw new Error(`Build ${sha} is not the current ${branch} commit (${head.sha}). Start a new Run workflow from ${branch}.`);
  }

  let target;
  try {
    target = (await git.getRef({...repo, ref: `tags/${tag}`})).data.object;
  } catch (error) {
    if (error.status === 404 && !published) return;
    throw error;
  }
  // Annotated tags refer to a tag object, lightweight tags to the commit.
  while (target.type === 'tag') {
    target = (await git.getTag({...repo, tag_sha: target.sha})).data.object;
  }
  if (target.type !== 'commit' || target.sha !== sha) {
    throw new Error(`Tag ${tag} points to ${target.sha}, expected build ${sha}. Refusing to proceed.`);
  }
}

module.exports = {checkRelease};
