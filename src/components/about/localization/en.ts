export const aboutEn = {
  title: 'About',
  seoDescription:
    'The work of Zeeshan, senior frontend engineer: seven problems fixed at SwiftConnect that you can try yourself, work history since 2017, skills and education.',
  invite: 'Take the lift down to where it started.',
  services: 'What I do',
  skills: 'Skills',
  education: 'Education',
  improvements: {
    title: 'What changed after I fixed it',
    problem: 'Problem',
    before: 'Before',
    now: 'Now',
  },
  work: {
    period: '{{from}} to {{to}}',
    since: '{{from}} to now',
    periodWithLength: '{{period}}, {{length}}',
  },
  fixes: {
    title: 'Some problems I’ve fixed',
    intro:
      'These come from my years at SwiftConnect. Each one is a small working copy, so open it and try it.',
    forms: {
      title: 'Forms that redrew themselves',
      result: 'One keystroke, one field',
      problem:
        'Big forms used to redraw every field on each keystroke. I gave each input its own subscription, so only the one you touch updates.',
      more: 'The team used the same pattern for complex forms on web and mobile. Type in either form to compare.',
      before: 'Fields redrawn before',
      after: 'Fields redrawn after',
      fields: {
        firstName: 'First name',
        lastName: 'Last name',
        company: 'Company',
        floor: 'Floor',
        badge: 'Badge number',
        role: 'Role',
        startDate: 'Start date',
        email: 'Email',
      },
    },
    library: {
      title: '3 copies of every button',
      result: 'One library, about two thirds less duplicate code',
      problem:
        '3 web apps each kept their own copy of the same UI, so every change was made 3 times. I built one shared library from scratch.',
      more: 'A fourth app used it from its first day. The two thirds is my estimate.',
      copies: '3 copies',
      one: 'One library',
      pick: 'Pick a button colour',
      colours: { green: 'Green', purple: 'Purple', orange: 'Orange' },
      apps: { app1: 'App 1', app2: 'App 2', app3: 'App 3' },
      save: 'Save',
      updated: {
        0: 'Nothing changed yet.',
        1: '1 of 3 apps updated. Two more to do by hand.',
        3: 'All 3 apps updated at once.',
      },
    },
    uploads: {
      title: 'Big files that could lock the page',
      result: 'Uploads read in the background',
      problem:
        'Customers upload contact lists of up to 5 MB. Reading one on the page can stop everything else, so I moved the work to a background thread from the start.',
      more: 'This demo reads 20 large files in a row and times the freeze on your own machine.',
      freeze: 'Longest freeze',
      onPage: 'Read it on the page',
      inBackground: 'Read it in the background',
      status: {
        idle: 'Press one and watch the ball.',
        reading: 'Reading…',
        done: '{{rows}} rows read.',
        blocked: 'This browser blocked the background thread.',
      },
    },
    tables: {
      title: 'Tables too long to load',
      result: 'Thousands of rows, a dozen on the page',
      problem: 'The list feels full, but only the rows you can see exist.',
      more: 'I used this on SwiftConnect’s heaviest tables.',
      rows: 'Rows that exist right now',
      label: 'A list of 10,000 visits',
      visit: 'Visit {{number}}',
      places: {
        reception: 'Reception',
        dock: 'Loading dock',
        floor: 'Floor 3',
        server: 'Server room',
        garage: 'Garage',
        roof: 'Roof terrace',
      },
    },
    sessions: {
      title: 'Signed out every single day',
      result: 'Sessions that last while you work',
      problem:
        'Customers used to be signed out once a day. Now the session renews while they’re active and ends when they walk away.',
      more: 'Stop moving to see it run out. Fifteen minutes is fifteen seconds here.',
      signedIn: 'Signed in',
      signedOut: 'Signed out safely',
      renewals: 'Times renewed: {{count}}',
      signIn: 'Sign in again',
    },
    emails: {
      title: 'One typo meant starting over',
      result: 'A design I questioned, then rebuilt',
      problem:
        'The first design let you add several emails but not edit them. I raised it, built a working demo, and shipped the editable version after customers reported the same problem.',
      more: 'Both emails have a typo. Try to fix it on each side.',
      before: 'The first design',
      after: 'What shipped',
      email: 'Email',
      delete: 'Delete',
    },
    errors: {
      title: 'Error logs only engineers could read',
      result: 'Support stopped waiting for a translation',
      problem:
        'Support had to ask an engineer what each log meant. I built the screen that shows what failed in plain words, plus Slack alerts, as part of a team.',
      more: 'This is example data.',
      raw: 'Raw log',
      plain: 'What support sees',
      message: 'Badge 4471 wasn’t assigned',
      advice:
        'Another person already uses this badge number. We tried 3 times. Give this person a new number.',
    },
  },
} as const
