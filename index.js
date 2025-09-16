#!/usr/bin/env node
// Function to log your details in the terminal
function logDetails() {
  const message = "Hey there! I'm Visal Raza Zaidi, a Software Developer passionate about MERN stack, frontend magic, and building meaningful projects.";
  const linkedinLink = "https://www.linkedin.com/in/vrzaidi/"; // update with your actual LinkedIn
  const githubLink = "https://github.com/VisalRazaZaidi"; // update with your GitHub
  const portfolioLink = "https://visalraza-portfolio.vercel.app/"; // update with your portfolio link

  // Lines to display
  const lines = [
    message,
    `LinkedIn: ${linkedinLink}`,
    `GitHub:   ${githubLink}`,
    `Portfolio:${portfolioLink}`
  ];

  // Find the longest line
  const maxLength = Math.max(...lines.map(line => line.length));

  // Function to pad each line so it fits the box
  const padLine = (line) =>
    `| \x1b[38;5;105m${line}${" ".repeat(maxLength - line.length)}\x1b[0m |`;

  // Build the box
  const topBottomBorder = `+${"-".repeat(maxLength + 2)}+`;
  const colorfulBox = [
    `\x1b[38;5;51m${topBottomBorder}\x1b[0m`,
    ...lines.map(padLine),
    `\x1b[38;5;51m${topBottomBorder}\x1b[0m`
  ].join("\n");

  console.log(colorfulBox);
}
// Call the function to log your details
logDetails();