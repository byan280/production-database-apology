// The Production Database Apology.
// A program that prints one apology: an incident report for the day
// production went down and the engineer responsible said sorry.
// One fixed message, no input, no clock, no randomness, no network,
// so every run prints exactly the same apology, byte for byte.

const APOLOGY = [
  "Dear valued users: earlier today, production was down for 47 minutes.",
  "Root cause: an engineer (me) ran a command I can only describe as",
  "'confident.' The command did exactly what I told it to do, which",
  "was the problem.",
  "Since then we have: 1) restored from backup, 2) revoked my",
  "confidence, 3) renamed the command to 'are-you-sure.'",
  "We apologize for the inconvenience, and for the 214 Slack",
  "messages that just said 'is it down for everyone.'",
  "Status: resolved. Dignity: still restoring from backup.",
];

// Print the apology, one line at a time.
console.log(APOLOGY.join("\n"));
