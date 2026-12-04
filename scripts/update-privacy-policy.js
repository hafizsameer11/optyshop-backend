/**
 * Update Privacy Policy Page
 * 
 * Inserts or updates the privacy policy page content in the database.
 * Run with: node scripts/update-privacy-policy.js
 * 
 * Requires: DATABASE_URL environment variable set in .env
 */

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const PRIVACY_POLICY_SLUG = 'privacy-policy';

const privacyPolicyContent = `
<h2>Informazioni societarie e titolare del trattamento</h2>
<p>Il sito www.optyshops.it è gestito da Erremme Group S.r.l.</p>
<p><strong>Sede legale:</strong> Viale Crotone 37/C, 88100 Catanzaro Lido (CZ), Italia.</p>
<p><strong>Partita IVA:</strong> 03262010790</p>
<p><strong>Numero REA:</strong> CZ-192829</p>
<p><strong>Email:</strong> info@optyshops.it</p>
<p><strong>Numero verde:</strong> 800 925 225</p>
<p><strong>Marchi aziendali:</strong> Célie e The Anchor.</p>

<h2>Riferimenti normativi</h2>
<p>Le presenti note legali sono predisposte ai sensi dell'articolo 2250 del Codice civile e del D.Lgs. 70/2003 in materia di commercio elettronico.</p>
<p>Il trattamento dei dati personali è disciplinato dal Regolamento UE 2016/679 (GDPR) e dal D.Lgs. 196/2003, come successivamente modificato dal D.Lgs. 101/2018.</p>

<h2>Proprietà intellettuale</h2>
<p>I contenuti, i loghi, le immagini e gli elementi grafici del sito sono tutelati dalla normativa vigente in materia di proprietà intellettuale. I marchi di terzi appartengono ai rispettivi titolari.</p>

<h2>Protezione dei dati personali</h2>
<p>Erremme Group S.r.l. è il titolare del trattamento dei dati personali raccolti nell'ambito delle attività di Optyshops.it, comprese quelle relative alla vendita di occhiali da vista con lenti graduate sulla base di prescrizione medica.</p>
<p>Per informazioni riguardanti il trattamento dei dati personali, le finalità, le basi giuridiche, i periodi di conservazione e l'esercizio dei propri diritti, l'utente è invitato a consultare l'informativa sulla privacy completa.</p>

<h2>Condizioni contrattuali</h2>
<p>Gli acquisti effettuati attraverso Optyshops.it sono disciplinati dalle Condizioni Generali di Vendita, consultabili nell'apposita sezione del sito.</p>
`;

async function main() {
  console.log('🔄 Updating privacy policy page...');

  // Try to find existing page by slug
  const existingPage = await prisma.page.findUnique({
    where: { slug: PRIVACY_POLICY_SLUG },
  });

  if (existingPage) {
    // Update existing page
    const updatedPage = await prisma.page.update({
      where: { id: existingPage.id },
      data: {
        title: 'Privacy e Note Legali',
        content: privacyPolicyContent.trim(),
        page_type: 'legal',
        is_published: true,
      },
    });
    console.log(`✅ Privacy policy page updated (ID: ${updatedPage.id}, slug: ${updatedPage.slug})`);
  } else {
    // Create new page
    const newPage = await prisma.page.create({
      data: {
        title: 'Privacy e Note Legali',
        slug: PRIVACY_POLICY_SLUG,
        content: privacyPolicyContent.trim(),
        page_type: 'legal',
        is_published: true,
      },
    });
    console.log(`✅ Privacy policy page created (ID: ${newPage.id}, slug: ${newPage.slug})`);
  }

  console.log('✨ Done!');
}

main()
  .catch((e) => {
    console.error('❌ Error updating privacy policy:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });