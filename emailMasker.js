function maskEmail(email){
  const domainStart = email.indexOf("@");
  
  const firstLetterOfEmail = email.slice(0,1);

  const lastLetterOfEmailBeforeDomainStart = email.slice(domainStart-1,domainStart);
  
  const domainStartAndEnd = email.slice(domainStart);
  
  const maskStartAndEnd = email.slice(1,domainStart-1);

  const maskNumber = maskStartAndEnd.length;

  const maskStart = maskStartAndEnd.replaceAll(maskStartAndEnd,"*".repeat(maskNumber));

  return `${firstLetterOfEmail}${maskStart}${lastLetterOfEmailBeforeDomainStart}${domainStartAndEnd}`

}

let email;
email = "apple.pie@example.com"

console.log(maskEmail(email))