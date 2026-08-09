// Page-specific data for the Cybersecurity page.

export const cyberThreats = [
  {
    id: 'phishing',
    icon: 'Fish',
    name: 'Phishing',
    what: 'Fraudulent messages (usually email or SMS) designed to trick people into revealing sensitive information like passwords or card details.',
    example: 'An email pretending to be from your bank asking you to "verify" your account through a fake link.',
    prevention: 'Never click suspicious links, verify requests through a separate channel, and enable multi-factor authentication.',
  },
  {
    id: 'malware',
    icon: 'Bug',
    name: 'Malware',
    what: 'Malicious software — including viruses, trojans, and spyware — designed to harm or exploit systems.',
    example: 'A trojan hidden in a downloaded file that steals data from your computer.',
    prevention: 'Install reputable antivirus software, keep systems updated, and avoid downloading files from untrusted sources.',
  },
  {
    id: 'ransomware',
    icon: 'Lock',
    name: 'Ransomware',
    what: 'Malware that encrypts a victim\'s data and demands payment in exchange for the decryption key.',
    example: 'A hospital\'s patient records become inaccessible until a ransom is paid.',
    prevention: 'Maintain regular offline backups and keep systems patched so attackers cannot exploit known vulnerabilities.',
  },
  {
    id: 'social-engineering',
    icon: 'UserX',
    name: 'Social Engineering',
    what: 'Manipulating people — rather than systems — into giving up confidential information or access.',
    example: 'A caller pretending to be from IT support asking for your password to "fix" an issue.',
    prevention: 'Verify identities independently, be skeptical of urgent requests, and never share credentials.',
  },
  {
    id: 'password-attacks',
    icon: 'KeyRound',
    name: 'Password Attacks',
    what: 'Attempts to guess or steal passwords, including brute-force and credential-stuffing attacks.',
    example: 'An attacker tries thousands of leaked username/password pairs on a website.',
    prevention: 'Use strong, unique passwords for each account and enable multi-factor authentication.',
  },
  {
    id: 'data-breaches',
    icon: 'FileWarning',
    name: 'Data Breaches',
    what: 'Unauthorized access to sensitive data, often exposing personal or financial information.',
    example: 'A company database is accessed by attackers, leaking customer records.',
    prevention: 'Encrypt sensitive data, enforce strong access controls, and monitor systems for unusual activity.',
  },
];

export const ciaTriad = [
  {
    id: 'confidentiality',
    icon: 'Lock',
    name: 'Confidentiality',
    description: 'Only authorized people should access information. Encryption and access controls help protect confidentiality.',
  },
  {
    id: 'integrity',
    icon: 'ShieldCheck',
    name: 'Integrity',
    description: 'Information should remain accurate and trustworthy, protected from unauthorized alteration.',
  },
  {
    id: 'availability',
    icon: 'Clock',
    name: 'Availability',
    description: 'Systems and information should be available to authorized users when needed.',
  },
];

export const securityBestPractices = [
  { icon: 'KeyRound', title: 'Strong Passwords', description: 'Use long, unique passwords for each account.' },
  { icon: 'Smartphone', title: 'Multi-Factor Authentication', description: 'Require a second form of verification beyond a password.' },
  { icon: 'RefreshCw', title: 'Software Updates', description: 'Keep operating systems and applications patched.' },
  { icon: 'Wifi', title: 'Secure Networks', description: 'Avoid public Wi-Fi for sensitive tasks; use a VPN when needed.' },
  { icon: 'HardDrive', title: 'Backups', description: 'Maintain regular backups so data can be recovered after an incident.' },
  { icon: 'Unlink', title: 'Suspicious-Link Awareness', description: 'Think before clicking links in unexpected emails or messages.' },
  { icon: 'EyeOff', title: 'Privacy Awareness', description: 'Share only necessary personal information and review privacy settings.' },
];

export default { cyberThreats, ciaTriad, securityBestPractices };
