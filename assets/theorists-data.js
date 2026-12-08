/*
  PEOPLE — directory data (Durham University and Newcastle University)
  --------------------------------------------------------------------
  Compiled December 2026 from university staff and research-group pages.
  Staff move and titles change: check entries periodically, and remove
  anyone who asks not to be listed.

  To add someone, copy this line into the right institution's people list:

    { name: "Jane Smith", role: "Lecturer in Political Theory", interests: "democracy, legitimacy", url: "https://..." },

  - url: their staff profile or personal website. If left out, the name links
    to the institution's page ("dept"). For people with no institutional page,
    there is a short profile page in the "people" folder (e.g. people/isa-trifan.html).
  - role and interests are optional.
  - organiser: true lists the person under "Organisers" at the top of the page
    instead of under their university.
  - People are listed alphabetically by the last word of their name. For a
    two-word surname, add e.g. sort: "Hutton Ferris" so they file under H.
*/
window.PTN_INSTITUTIONS = [
  { name: "Durham University",
    dept: "https://www.durham.ac.uk/research/institutes-and-centres/political-thought/",
    people: [
      { name: "Christopher Finlay", role: "Professor in Political Theory", interests: "Enlightenment and republican political thought, ethics of violence and armed conflict, just war theory, Arendt", url: "https://www.durham.ac.uk/staff/christopher-j-finlay/" },
      { name: "Maria Dimova-Cookson", role: "Professor in Political Theory", interests: "liberty, positive and negative freedom, T.H. Green, meritocracy", url: "https://www.durham.ac.uk/staff/maria-dimova-cookson/" },
      { name: "Jan Kandiyali", organiser: true, role: "Associate Professor in Political Theory; Director, Centre for Political Thought", interests: "Marx, social and political philosophy, work", url: "https://www.durham.ac.uk/staff/jan-kandiyali/" },
      { name: "Jessica Begon", role: "Associate Professor in Political Theory", interests: "disability and justice, paternalism, the capability approach, epistemic injustice", url: "https://www.durham.ac.uk/staff/jessica-e-begon/" },
      { name: "Brian Carey", role: "Associate Professor in Political Theory", interests: "political feasibility, non-ideal theory, public reason, linguistic justice", url: "https://www.durham.ac.uk/staff/brian-carey/" },
      { name: "Elizabeth Kahn", role: "Associate Professor in Political Theory", interests: "structural injustice, protest and civil resistance, activist legitimacy, aggregative harm", url: "https://www.durham.ac.uk/staff/elizabeth-kahn/" },
      { name: "Lewis Mates", role: "Associate Professor in Political Theory", interests: "history of political thought, ideologies, democratic theory, labour and working-class history", url: "https://www.durham.ac.uk/staff/lewis-mates/" },
      { name: "Adam Lovett", organiser: true, role: "Assistant Professor in Political Theory", interests: "democratic theory, democratic failure, equality and political authority", url: "https://www.durham.ac.uk/staff/adam-lovett/" },
      { name: "Sebastien Bishop", role: "Teaching Fellow in Political Theory", interests: "free speech, emotional expression, consent", url: "https://www.durham.ac.uk/staff/sebastien-bishop/" },
      { name: "Iason Papaioannou-Turner", role: "Teaching Fellow in Political Theory", interests: "philosophy of labour markets, philosophy of childhood and education, theories of flourishing, algorithmic management and work", url: "https://www.durham.ac.uk/staff/iason-papaioannou-turner/" }
    ] },
  { name: "Newcastle University",
    dept: "https://www.ncl.ac.uk/gps/research/politics-research/political-theory/",
    people: [
      { name: "Hartmut Behr", role: "Professor of International Politics", interests: "international political theory", url: "https://www.ncl.ac.uk/gps/staff/profile/hartmutbehr.html" },
      { name: "Derek Bell", role: "Professor of Environmental Political Theory", interests: "environmental political theory", url: "https://www.ncl.ac.uk/gps/staff/profile/derekbell.html" },
      { name: "Stephen Elstub", role: "Professor of Democratic Politics", interests: "deliberative democracy, democratic innovations, citizens' assemblies", url: "https://www.ncl.ac.uk/gps/staff/profile/stephenelstub.html" },
      { name: "Peter Jones", role: "Emeritus Professor of Political Philosophy", interests: "toleration, neutrality, religious exemption, group rights, human rights", url: "https://www.ncl.ac.uk/gps/staff/profile/peterjones.html" },
      { name: "Jemima Repo", role: "Reader in Political and Feminist Theory", interests: "feminist theory, biopolitics", url: "https://www.ncl.ac.uk/gps/staff/profile/jemimarepo.html" },
      { name: "Andrew Walton", role: "Senior Lecturer in Political Philosophy; Co-convenor, Political Theory cluster", interests: "economic ethics, justice in housing policy, trade justice, moral analysis in public policy", url: "https://www.ncl.ac.uk/gps/staff/profile/andrewwalton.html" },
      { name: "Nicola Mulkeen", role: "Lecturer in Political Philosophy; Co-convenor, Political Theory cluster", interests: "justice, equality, exploitation, intergenerational justice, basic income", url: "https://www.ncl.ac.uk/gps/staff/profile/nicolamulkeen.html" },
      { name: "Graham Long", role: "Senior Lecturer in Politics", interests: "global justice, universalism and relativism, liberal political theory, the UN Sustainable Development Goals", url: "https://www.ncl.ac.uk/gps/staff/profile/grahamlong.html" },
      { name: "Johannes Kniess", organiser: true, role: "Senior Lecturer in Political Philosophy", interests: "health ethics, bioethics, paternalism, liberal neutrality, global justice", url: "https://www.ncl.ac.uk/gps/staff/profile/johanneskniess.html" },
      { name: "Ian O'Flynn", role: "Professor of Political Theory", interests: "deliberative democracy, power-sharing and divided societies, compromise, the public interest", url: "https://www.ncl.ac.uk/gps/staff/profile/ianoflynn.html" },
      { name: "Isa Trifan", role: "Lecturer in Political Philosophy", interests: "fairness and fair play, the rights of parents and children, the costs of children, values underpinning public policy", url: "people/isa-trifan.html" },
      { name: "David Rischel", role: "Postdoctoral Researcher", interests: "territory, land and property, democracy, affective polarisation, distributive justice", url: "people/david-rischel.html" },
      { name: "Jaeim Park", role: "Postdoctoral Researcher", interests: "ecofeminist political economy, republican political theory, care ethics, degrowth", url: "people/jaeim-park.html" },
      { name: "Daniel Hutton Ferris", sort: "Hutton Ferris", organiser: true, role: "Lecturer in Political Theory and Philosophy", interests: "democratic theory, random selection and lottocracy, history of political thought, comparative political theory", url: "https://danielhuttonferris.com/" }
    ] }
];
