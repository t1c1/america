/**
 * Patriotic Quotes - America 250 Edition
 * Celebrating 250 years of American freedom (1776-2026)
 */

export interface PatrioticQuote {
  text: string;
  author: string;
  year?: number;
}

export const PATRIOTIC_QUOTES: PatrioticQuote[] = [
  {
    text: "We the People of the United States, in Order to form a more perfect Union...",
    author: "U.S. Constitution",
    year: 1787
  },
  {
    text: "Give me liberty, or give me death!",
    author: "Patrick Henry",
    year: 1775
  },
  {
    text: "Ask not what your country can do for you – ask what you can do for your country.",
    author: "John F. Kennedy",
    year: 1961
  },
  {
    text: "Government of the people, by the people, for the people, shall not perish from the earth.",
    author: "Abraham Lincoln",
    year: 1863
  },
  {
    text: "The only thing we have to fear is fear itself.",
    author: "Franklin D. Roosevelt",
    year: 1933
  },
  {
    text: "We hold these truths to be self-evident, that all men are created equal.",
    author: "Declaration of Independence",
    year: 1776
  },
  {
    text: "The tree of liberty must be refreshed from time to time.",
    author: "Thomas Jefferson",
    year: 1787
  },
  {
    text: "In the truest sense, freedom cannot be bestowed; it must be achieved.",
    author: "Franklin D. Roosevelt",
    year: 1936
  },
  {
    text: "America was not built on fear. America was built on courage, on imagination and an unbeatable determination.",
    author: "Harry S. Truman",
    year: 1947
  },
  {
    text: "The American dream is not that every man must be level with every other man. The American dream is that every man must be free to become whatever God intends he should become.",
    author: "Ronald Reagan",
    year: 1979
  },
  {
    text: "There is nothing wrong with America that cannot be cured by what is right with America.",
    author: "Bill Clinton",
    year: 1993
  },
  {
    text: "This nation will remain the land of the free only so long as it is the home of the brave.",
    author: "Elmer Davis",
    year: 1942
  }
];

/**
 * Get a random patriotic quote
 */
export function getRandomQuote(): PatrioticQuote {
  return PATRIOTIC_QUOTES[Math.floor(Math.random() * PATRIOTIC_QUOTES.length)];
}
