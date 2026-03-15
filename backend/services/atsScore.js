function calculateATS(resume, keywords){

 let matches = 0;

 keywords.forEach(k=>{
  if(resume.toLowerCase().includes(k)){
   matches++;
  }
 });

 const score = (matches / keywords.length) * 100;

 return Math.round(score);
}

module.exports = calculateATS;