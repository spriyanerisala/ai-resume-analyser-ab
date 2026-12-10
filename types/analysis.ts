export type InterviewQuestion = {
     question : string,
     answer : string
};

export type ResumeAnalysis = {
    candidateName : string,
    atsScore : number,
    summary : string,
    strengths : string[],
    weakness : string[],
    technicalSkills : string[],
    softSkills : string[],
    matchedKeywords : string[],
    missingKeywords : string[],
    experienceAnalysis : string,
    educationAnalysis : string,
    improvements : string[],
    interviewQuestions : {
        easy : InterviewQuestion[],
        medium : InterviewQuestion[],
        hard : InterviewQuestion[],
    };
};