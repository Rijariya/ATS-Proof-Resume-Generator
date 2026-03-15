const extractKeywords = (jobDescription) => {

 const keywords = [
  "react",
  "node",
  "mongodb",
  "javascript",
  "rest api",
  "agile",
  "leadership"
 ];

 const found = keywords.filter(k =>
   jobDescription.toLowerCase().includes(k)
 );

 return found;

};

module.exports = extractKeywords;