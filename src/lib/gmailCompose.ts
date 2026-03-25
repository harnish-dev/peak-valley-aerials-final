/**
 * Opens a Gmail compose window with pre-filled fields for notifying clients
 * that their project deliverables are ready.
 */
export function openGmailCompose({
  to,
  projectName,
  description,
  portalUrl,
}: {
  to: string[];
  projectName: string;
  description?: string;
  portalUrl: string;
}) {
  const subject = `Your ${projectName} Deliverables Are Ready — Peak Valley Aerials`;

  const body = [
    `Hi,`,
    ``,
    `I hope you're doing well!`,
    ``,
    `I'm happy to share that your project "${projectName}" deliverables are now ready for your review.`,
    ...(description ? [``, description] : []),
    ``,
    `You can access everything using the link below:`,
    portalUrl,
    ``,
    `Please take your time to go through the deliverables. If you have any questions, feedback, or would like any revisions, feel free to reply directly to this email—I'd be glad to help.`,
    ``,
    `Looking forward to hearing your thoughts!`,
    ``,
    `Warm regards,`,
    `Brian Austin | Peak Valley Aerials`,
  ].join('\n');

  const params = new URLSearchParams({
    view: 'cm',
    to: to.join(','),
    su: subject,
    body,
  });

  window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank');
}
