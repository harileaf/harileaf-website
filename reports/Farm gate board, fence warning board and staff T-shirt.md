# Farm gate board, fence warning board and staff T-shirt

Written on 3 December 2026 for Ankur and Nishit.

Status: the three designs are made and are on GitHub (`main`, folder `print-designs/`, last commit `041c0f3`). On 3 December 2026 Ankur gave the GST number for the gate board, took the farm name and the phone number off the fence board, and **confirmed the Marathi and Hindi wording**. The gate board and the fence board can go to the board maker. The T-shirt waits for the colour, the sleeve print and the 7 sizes (part 7).

## 1. What Ankur asked, and what was there before

Ankur asked on 3 December 2026 for three things:

1. A board for the farm gate with the brand HariBhari and the company name, with GST and other details, for the gate and for Google's check. He also asked whether one was designed already, and for sizes to give the board maker.
2. Three warning boards for the electric (jhatka) fence: Marathi first, Hindi second, English third, with a picture a child understands.
3. A T-shirt for the staff with the brand and the company.

What was there before:

- **No gate board was designed.** The Google notes only fixed its wording: "HariBhari" in large letters and "Harileaf Agri Tech LLP" in small letters under it (`Google Business Profile and Search Console setup.md`).
- **No fence warning board** was designed.
- **No HariBhari T-shirt** was designed. The older brand kit (outside the repositories, in the company's `Branding` folder) holds six T-shirt designs with the HariLeaf company logo only, and a roll-up banner. The new shirt uses the same leaf mark and the same colours.

## 2. Where the files are

On Ankur's computer: `D:\Agriculture\Company\Website\print-designs\`

On GitHub: repository `harileaf/harileaf-website`, branch `main`, folder `print-designs/`.

| For whom | File | What it is |
|---|---|---|
| Board maker and T-shirt printer | `Instructions for the board maker and the T-shirt printer.pdf` | Three sheets: sizes, material, colours, letter heights, fixing. Also as three PNG pictures, to send by WhatsApp |
| Board maker | `gate-board/HariBhari-gate-board-6x3ft-with-GSTIN.pdf` | Gate board at full size, with the GST number. It is the one gate board file |
| Board maker | `fence-warning/electric-fence-warning-2x3ft.pdf` | Fence warning board at full size. Print 3 |
| T-shirt printer | `staff-tshirt/print-1-front-left-chest-for-dark-shirt` (.pdf and .png) | Front print, 90 mm wide |
| T-shirt printer | `staff-tshirt/print-2-back-for-dark-shirt` (.pdf and .png) | Back print, 300 mm wide |
| T-shirt printer | `staff-tshirt/print-3-right-sleeve-for-dark-shirt` (.pdf and .png) | Sleeve print, 60 mm wide |
| T-shirt printer | the same three files ending `for-light-shirt` | For an off-white shirt |
| Ankur | `staff-tshirt/staff-tshirt-mockup.pdf` and `…-preview.png` | How the shirt looks, front and back, drawn to scale |

Each `…-preview.png` is a picture to look at. The print files are the PDF files. In every PDF each letter is an outline, so the printer needs no font and cannot change a word by mistake.

## 3. The gate board

**Size: 1830 mm wide, 915 mm high (6 ft by 3 ft).** The shape is 2 to 1, so the same file also prints at 2440 by 1220 mm (8 ft by 4 ft) or at 1220 by 610 mm (4 ft by 2 ft).

Every detail on the board, from the top:

| On the board | Letter height | Note |
|---|---|---|
| The leaf mark of the logo | 414 mm high | Light green on dark green |
| हरीभरी | 170 mm | The name in Marathi letters comes first |
| HariBhari | 170 mm | The same letter as the logo (Manrope ExtraBold). This is the name Google looks for |
| हरीलीफ ॲग्री टेक एलएलपी and Harileaf Agri Tech LLP | 34 mm | The company, in both scripts, on one line |
| मु. पिंजाळ, ता. वाडा, जि. पालघर, महाराष्ट्र ४२१३०३ | 31 mm | Address in Marathi |
| Pinjal village, Wada taluka, Palghar district, Maharashtra 421303 | 26 mm | Address in English |
| +91 98209 66177 and +91 92206 61678 | 33 mm | The two public numbers |
| haribhari.com, harileaf.org, harileafagritech@gmail.com | 24 mm | One line |
| GSTIN and the 15 characters of the GST number | 30 mm | At the lower left |

The GST number (Ankur, 3 December 2026):

- Ankur gave the number and asked for it on the board. It is in the board file `HariBhari-gate-board-6x3ft-with-GSTIN.pdf`, as the word GSTIN and the 15 characters, at the lower left.
- Ankur said the same day that the number may be public. It is on GitHub in `print-designs/src/gstin.txt`, and it is on both websites (`Trust on both websites - GST number, company name and backlinks.md`).
- The build checks the number before it goes on the board: the pattern of a GSTIN, and the last character against the first 14. The number passes both. Not checked: that the GST portal shows this number for Harileaf Agri Tech LLP. Ankur compares the printer's proof with the GST registration certificate.
- The instruction sheet shows the board as it is printed, with the number.

Not on the board, and why:

- **FSSAI and PGS-India numbers.** Both are applied for, so there is no number yet. When the FSSAI licence comes, a copy of it is shown at the premises, and its number can go on a small plate under the board.
- **The words "organic", "natural" and the other reserved words.** Same rule as on both websites.

Material and fixing (the instruction sheet has the full list): 3 mm aluminium composite panel on a painted steel frame, outdoor vinyl print with matt UV lamination or direct UV print, on two steel posts in concrete beside the gate, facing the road, lower edge about 1.8 m above the road.

Colours: green `#196A5E`, light green `#8FC5A8`, olive `#9FB17D`, off-white `#F7F9F5`, dark `#22302A`, white. They are the colours of the HariBhari logo and the shop.

Why the board is made this way:

1. **Google.** Google's help page for the video check asks the video to show the business signage. Guides for this check say the name must be on a permanent fixture and that a vinyl banner does not count. So the board is a rigid panel, and "HariBhari" stands alone on its line, exactly as the profile is named.
2. **Marathi.** Maharashtra changed its Shops and Establishments Act in 2022: a name board must show the name in Marathi in Devanagari letters, Marathi first, and not smaller than any other script. Whether the farm counts as an "establishment" under that Act was not checked. The board follows the rule in any case: हरीभरी is first and has the same letter height as HariBhari. It also helps: most people who pass the gate read Marathi.
3. **GST.** Rule 18 of the CGST Rules asks a registered person to show the GSTIN on the name board at the entry of the principal place of business and of every additional place of business. Ankur decided on 3 December 2026 that the number goes on the board. One point stays with the chartered accountant: whether the farm is entered as a place of business in the company's GST registration (part 7, point 4).

## 4. The fence warning board

**Size: 610 mm wide, 915 mm high (2 ft by 3 ft). Three boards of the same design.**

From the top:

| Part | Wording | Meaning |
|---|---|---|
| Black band, yellow letters 35 mm high | धोका, then खतरा, then DANGER, side by side | "Danger" in Marathi, Hindi, English |
| Picture 1 | A hand at a wire inside a red circle with a red bar | Do not touch |
| Picture 2 | A person touches the fence wire: a spark at the hand, red shock lines round the body | It gives a shock |
| Marathi, 40 mm and 25 mm | विजेचे कुंपण / तारेला हात लावू नका. / विजेचा झटका बसेल. | Electric fence. Do not touch the wire. You will get an electric shock. |
| Hindi, 40 mm and 25 mm | बिजली की बाड़ / तार को हाथ न लगाएँ। / करंट लगेगा। | Electric fence. Do not touch the wire. You will get a shock. |
| English, 40 mm and 25 mm | Electric fence / Do not touch the wire. / You will get a shock. | |

Ankur confirmed the Marathi and Hindi wording on 3 December 2026. The board carries the warning only: the same day Ankur took the farm name and the phone number off it. The space is used for larger pictures and more room between the three languages. The black frame is 10 mm wide on three sides, with the black band for the word "danger" at the top.

The board follows the sign rules of the electric fence standard (IEC 60335-2-76; the Indian standard for the fence machine is IS 302-2-76). The standard itself is sold, not free, so these figures are taken from the manuals of fence machine makers, which quote it:

- the sign is at least 100 by 200 mm,
- the ground is yellow on both sides,
- the lettering is black, cannot be rubbed off, is on both sides, and is at least 25 mm high,
- where the fence runs along a public road or path, signs are fixed at short distances, on the fence posts or clamped to the wire.

Our board is much larger than the smallest size, and its smallest warning line is 25 mm high.

Where the three boards go: one at the gate, two where people come nearest to the fence. The middle of the board is 1.2 m to 1.5 m above the ground, so that a child sees the pictures. The board is never hung on a live wire.

**Three boards do not cover the whole fence.** Along a side that faces a public road or path, add the small yellow signs that the supplier of the fence machine sells.

### For Ankur's decision: safety and law

This is a legal and safety matter, so it is flagged for Ankur. It is not advice from a lawyer.

1. The fence must be fed only by a fence machine (energiser) made for this job, which gives short pulses, run from a battery or a solar panel. Ask the supplier for the BIS mark and the standard number IS 302-2-76 on the machine. The Bureau of Indian Standards proposed in 2024 to make this certificate compulsory for every fence machine sold in India. The date from which it applies was not confirmed.
2. A fence wire must never be joined to the mains supply. News reports from Maharashtra show what follows: 13 people killed in one year by illegal electric fences round farms in Chandrapur district, and a man in Nagpur sentenced to three years in prison after a death at his fence.
3. A warning board does not remove the owner's duty. It lowers the risk that a visitor, a child or a neighbour touches the wire.

## 5. The staff T-shirt

| Part | Design |
|---|---|
| Shirt | Round neck, half sleeve, 100 % cotton, 180 GSM, bio-washed. Dark green: bottle green or dark teal, the stock shade nearest to `#196A5E` |
| Front, left chest | The HariBhari logo, 90 mm wide: leaf mark in light green, name in white |
| Back | The name in two scripts as on the gate board, 300 mm wide, letters 39 mm high. Under it: Harileaf Agri Tech LLP, and haribhari.com |
| Right sleeve | The HariLeaf company logo, 60 mm wide, light green |
| Print colours | White and light green `#8FC5A8`. Two flat colours |
| Print method | For 7 shirts: DTF transfer. For 25 or more: screen print |

Why this design:

- **The back print is the large one.** In our farm photos the workers bend to cut or plant, and the camera sees their backs. A large white name on dark green reads in such a photo.
- **Dark green hides soil.** An off-white shirt is cooler in the sun, but it shows soil after one day. Files for an off-white shirt are there as a second choice.
- **The board and the shirt use the same name block** (the leaf mark with हरीभरी and HariBhari). It is one drawing, `src/art/lockup.svg`.

Still needed from Ankur: the size of each of the 7 people.

## 6. The staff photo on the websites: not changed

Ankur asked for the T-shirt design to be put on the staff in the photo that is on the website. **This was not done, and no photo on either site changed.** The reasons:

1. Both sites show our own photos under one rule, written in `Farm photos used on both websites.md`: nothing was added to a photo or removed from it. A shirt painted onto a worker breaks that rule.
2. harileaf.org is read by investors. A photo that shows staff in a shirt they were not wearing is a false picture.
3. The tools here cannot paint a shirt onto a bent worker so that it looks real.

What happens in its place: the mock-up shows the shirt (`staff-tshirt/staff-tshirt-mockup-preview.png`). When the 7 shirts are printed (Ankur's date: about 17 December 2026), take new photos of the staff at work in them. Those photos can take the place of the cutting photo on `/how-we-farm/` and on the shop's `/rice/`.

Ankur decides. If he still wants an edited photo, it needs his clear yes, and the photo rule in the notes changes with it.

## 7. Open points for Ankur

Points 1 to 4 and point 9 are answered. On 3 December 2026 Ankur wrote that the Marathi and Hindi wording is fine. No survey or gat number is added to the address. The two boards can go to the board maker.

1. **The name in Marathi letters.** Is हरीभरी right? Is हरीलीफ ॲग्री टेक एलएलपी right for the company?
2. **The address in Marathi.** Is the village written पिंजाळ? The line reads: मु. पिंजाळ, ता. वाडा, जि. पालघर, महाराष्ट्र ४२१३०३. Should a survey or gat number be added?
3. **The fence wording.** A person who reads Marathi and a person who reads Hindi should each read the three lines of part 4.
4. **GSTIN on the gate board: decided, yes** (Ankur, 3 December 2026). The file to print is "with GSTIN". Still for the chartered accountant: is the farm at Pinjal entered as the principal place or an additional place of business in the GST registration? This is a tax matter for Ankur.
5. **Shirt colour:** dark green (advised) or off-white.
6. **Sleeve print:** yes or no. It is the third print and adds to the cost of each shirt.
7. **Sizes** of the 7 staff.
8. **Board size:** 6 ft by 3 ft is advised. 8 ft by 4 ft is the choice if the gate is far from the road.
9. **The GST number on GitHub: decided, yes** (Ankur, 3 December 2026). It is also on both websites.

Prices are not in this note. The board maker and the printer quote them.

## 8. For Nishit

- Nothing to do on the websites for this work.
- The GST number is in `print-designs/src/gstin.txt`. The build puts it on the gate board and checks it.
- When the gate board is up, the Google video can be recorded (`Google Business Profile and Search Console setup.md`, part 5): the village board or a road sign first, then the gate board, then the farm.
- When the staff have the shirts, ask Ankur for new photos. `Farm photos used on both websites.md` and `reports/photo-tools/` say how a photo is prepared and published.
- To change a word, a size or a colour: edit the SVG file in `print-designs/src/art/` and run `python -I tools/build.py` in `print-designs/` (it needs Windows, Google Chrome, and Python with PyMuPDF and numpy). `print-designs/README.md` has the steps.

## 9. How the files were checked

- The build checks every file: the page size in millimetres, that no font is left in the PDF, and that the final file looks like the first print.
- That last check found a real fault on the way: on the three instruction sheets the fence drawing was cut off and some letters were wrong. The cause was found (the three pages shared the names of their parts) and repaired, and the check now stops the build if it comes back.
- Measured sizes of the T-shirt prints in the final files: 90.0 mm, 300.0 mm and 60.0 mm wide.
- The GSTIN line, measured in the final gate board file: capital letters 30 mm high, the line runs from 111 mm to 664 mm from the left edge, and the line with the web addresses starts at 805 mm. The first print of the page was read back and holds the 15 characters as given.
- In commit `6f05431` the number was kept out of git, because Ankur had not yet said it may be public. Since commit `041c0f3` it is in git.
- The website: 49 unit tests pass, the type check has 0 errors, the build completes. The live check after the publish is in `Update for Nishit 3 December 2026.md`, part 1.
- The Marathi and Hindi wording: Ankur confirmed it on 3 December 2026.

## Check before sending

- Open placeholders: none.
- Assumptions: "3 warning boards" is read as one design printed three times. Ankur confirmed the Marathi and Hindi wording on 3 December 2026.
- Facts to verify: the 15 characters of the GST number on the printer's proof, against the registration certificate. The date from which the BIS certificate for fence machines is compulsory. Whether the Marathi name board rule applies to a farm.
- Money, legal and tax points for Ankur's decision: whether the farm is a place of business in the GST registration (tax), the Marathi name board rule (legal), the fence machine and the mains rule (legal and safety).
- Attachments: none. The files are in `print-designs/` on `main`.

## Sources

- Google Business Profile Help: [Verify with a video recording](https://support.google.com/business/answer/14271705?hl=en)
- Search Engine Journal: [Google Business Profile video verification](https://searchenginejournal.com/google-business-profile-video-verification/462489)
- ClearTax: [Display of GST registration certificate and GSTIN](https://cleartax.in/s/display-gst-registration-certificate-gstin)
- GSTZen: [CGST Rule 18, display of registration certificate and GSTIN on the name board](https://gstzen.in/a/display-of-registration-certificate-and-goods-and-services-tax-identification-number-on-the-name-board-cgst-rule-18.html)
- SCC Online: [Maharashtra mandates name boards in Marathi](https://www.scconline.com/blog/post/2022/03/29/maharashta-government-mandates-name-boards-to-be-in-marathi-at-shops-and-establishments-vide-maharashtra-shops-and-establishments-regulation-of-employment-and-conditions-of-service-amendment-act/)
- The Federal: [Rule for shops to display name in Marathi reasonable, Bombay High Court](https://thefederal.com/states/west/maharashtra/rule-for-shops-to-display-name-in-marathi-reasonable-bombay-hc)
- Gallagher fence energizer manual (quotes the sign rules): [manuals.online](https://manuals.online/gallagher/power-supply/mbs1000i/user-manual/1jdsi)
- Patura P350 manual (quotes the sign rules): [manualslib.de](https://www.manualslib.de/manual/115709/Patura-P350.html?page=46)
- Kerbl: [Warning sign, electric fence](https://www.kerbl.com/en/product/warning-sign-electric-fence-17396)
- IEC: [IEC 60335-2-76:2018](https://webstore.iec.ch/publication/60232)
- Bureau of Indian Standards: [IS 302-2-76 (1999)](https://archive.org/download/gov.in.is.302.2.76.1999/is.302.2.76.1999.pdf)
- ELP Law: [Proposed mandatory BIS certification for electric fence energizers](https://elplaw.in/leadership/bis-update-proposed-mandatory-certification-for-electric-fence-energizers/)
- Lokmat Times: [Thirteen people killed in one year due to illegal electric fencing around farms in Chandrapur](https://www.lokmattimes.com/maharashtra/thirteen-people-killed-in-one-year-due-to-illegal-electric-fencing-around-farms-in-chandrapur-a505)
- Lokmat Times: [Nagpur man sentenced to 3 years imprisonment for death due to electric fence](https://www.lokmattimes.com/maharashtra/nagpur-man-sentenced-to-3-years-imprisonment-for-death-due-to-electric-fence/amp)
- FSSAI: [Conditions of licence](https://mail.fssai.gov.in/upload/uploadfiles/files/Condition_License_23_03_2022.pdf), [Food Safety Display Boards](https://fssai.gov.in/cms/food-safety-display-boards.php)
