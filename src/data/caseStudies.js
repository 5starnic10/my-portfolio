// Long-form write-ups linked from project files and the Quick view.
// Written from the team's final report; keep claims in sync with it.

export const caseStudies = {
  'coffeemaker-cicd': {
    projectId: 'coffeemaker-cicd',
    title: 'CoffeeMaker CI/CD Pipeline',
    subtitle: 'A release pipeline for a Node.js API, and the staging environment I owned inside it.',
    meta: [
      ['Course', 'CSC 519 DevOps, NC State'],
      ['When', 'Nov – Dec 2026'],
      ['Team', 'Abby Blancett, Alexis Chan, Nicole Tan'],
      ['My part', 'Staging environment and secret management'],
      ['Stack', 'Ansible, PM2, GitHub Actions, Docker, nginx, Node.js'],
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'The course gave us CoffeeMaker, a small Node.js and Express API for coffee orders. Our job was not the app itself but everything around it: take a change from a developer’s feature branch to a running production container automatically, the same way every time, and make it quick to undo if a release goes wrong.',
          'We chose to support the provided app instead of bringing our own, so nearly all of our time went into the pipeline rather than application code.',
        ],
      },
      {
        heading: 'How the pipeline works',
        steps: [
          ['Branch and review', 'Every feature starts as a GitHub issue and its own branch off dev. Changes reach dev only through a reviewed pull request; main, dev and the release branches are protected.'],
          ['Check every PR', 'GitHub Actions on a self-hosted runner installs with npm ci, runs ESLint, the Jest and Supertest API tests, and ansible-lint. If anything fails, it comments on the PR.'],
          ['Cut a release', 'Merging a release-* branch into main creates a tagged GitHub Release automatically. That is how release-1.0.0 was published.'],
          ['Stage it', 'An Ansible playbook builds the staging server from nothing and runs the app under PM2. This is the part I owned.'],
          ['Ship it', 'Production runs in Docker with a blue/green deploy: the new version starts in the idle container, must pass a health check, and only then does nginx switch traffic to it.'],
        ],
      },
      {
        heading: 'Who did what',
        body: [
          'Each of us owned one area. Alexis built the GitHub Actions workflow, the ansible-lint job, the release trigger and the branch protections. Abby wrote the Dockerfile and the blue/green deployment playbook. I owned the staging environment and secret management, described below.',
        ],
      },
      {
        heading: 'What I built: a staging server you can throw away',
        body: [
          'The playbook (ansible-playbook.yaml) installs Node.js and npm, creates /var/www/coffeemaker, copies in the app with its tests and config, installs dependencies, and starts the app under PM2. Because every step is code, we can wipe the server and rebuild it exactly the same way instead of configuring it by hand.',
        ],
      },
      {
        heading: 'Decisions and why',
        decisions: [
          ['npm ci instead of npm install', 'npm ci installs exactly what package-lock.json pins, so staging runs the same dependency versions CI just tested. npm install can quietly resolve newer versions.'],
          ['PM2, registered with systemd', 'PM2 restarts the app if it crashes. Registering it with systemd brings the app back after a reboot, so staging stays up without anyone logging in to restart it.'],
          ['The API key never touches the repo', 'The app needs an API key (APP_API_KEY). Instead of a config file, it lives in GitHub Actions secrets and the playbook reads it from the environment at deploy time. I marked that task no_log so Ansible does not print it, and git-ignored .env so a local copy cannot be committed by accident.'],
        ],
      },
      {
        heading: 'What went wrong',
        body: [
          'The first version of the playbook failed during the dependency install because package.json and package-lock.json had drifted apart. I brought them back in line, which also meant staging and CI finally installed the same thing.',
          'Then Alexis added the ansible-lint job to CI and my playbook failed it. I worked through every warning: fully qualified module names, explicit file modes, changed_when conditions on commands, and trailing whitespace. After that the playbook passed the same gate as the application code.',
        ],
      },
      {
        heading: 'Results',
        bullets: [
          'Staging rebuilds identically from a single playbook run.',
          'The API key is never in the repository or in Ansible’s output.',
          'Every pull request is linted and tested before it can merge, and release-1.0.0 was published by the pipeline itself.',
          'A bad production release never receives traffic: if the health check fails, nginx is never switched, and the previous container stays up for an instant rollback.',
        ],
      },
      {
        heading: 'What we cut, and what I would do next',
        body: [
          'Our proposal included a separate end-to-end test suite for staging. We did not build it; the Jest and Supertest API tests run in CI on every pull request instead. We also dropped runtime monitoring and logging partway through.',
          'If I kept going, I would run those API tests against the staging server after each deploy, so a release is checked on a real machine and not only in CI, and then add the end-to-end tests we planned.',
        ],
      },
    ],
    codeNote: 'The repository is a private course repo, so the code is available on request.',
  },
};

export const getCaseStudy = (id) => caseStudies[id];
