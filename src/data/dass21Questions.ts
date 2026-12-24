export type DassAnswer = 0 | 1 | 2 | 3;

export interface DassQuestion {
  id: number;
  statement: string;
  subscale: "depression" | "anxiety" | "stress";
}

export const dassQuestions: DassQuestion[] = [
  { id: 1, statement: "I found it hard to wind down", subscale: "stress" },
  { id: 2, statement: "I was aware of dryness of my mouth", subscale: "anxiety" },
  { id: 3, statement: "I couldn't seem to experience any positive feeling at all", subscale: "depression" },
  { id: 4, statement: "I experienced breathing difficulty (for example, excessively rapid breathing or breathlessness without physical exertion)", subscale: "anxiety" },
  { id: 5, statement: "I found it difficult to work up the initiative to do things", subscale: "depression" },
  { id: 6, statement: "I tended to over-react to situations", subscale: "stress" },
  { id: 7, statement: "I experienced trembling, for example in the hands", subscale: "anxiety" },
  { id: 8, statement: "I felt that I was using a lot of nervous energy", subscale: "stress" },
  { id: 9, statement: "I was worried about situations in which I might panic and make a fool of myself", subscale: "anxiety" },
  { id: 10, statement: "I felt that I had nothing to look forward to", subscale: "depression" },
  { id: 11, statement: "I found myself getting agitated", subscale: "stress" },
  { id: 12, statement: "I found it difficult to relax", subscale: "stress" },
  { id: 13, statement: "I felt down-hearted and blue", subscale: "depression" },
  { id: 14, statement: "I was intolerant of anything that kept me from getting on with what I was doing", subscale: "stress" },
  { id: 15, statement: "I felt I was close to panic", subscale: "anxiety" },
  { id: 16, statement: "I was unable to become enthusiastic about anything", subscale: "depression" },
  { id: 17, statement: "I felt I wasn't worth much as a person", subscale: "depression" },
  { id: 18, statement: "I felt that I was rather touchy", subscale: "stress" },
  { id: 19, statement: "I was aware of the action of my heart in the absence of physical exertion", subscale: "anxiety" },
  { id: 20, statement: "I felt scared without any good reason", subscale: "anxiety" },
  { id: 21, statement: "I felt that life was meaningless", subscale: "depression" },
];
