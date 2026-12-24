// Update this one object when a new Paper Edition is approved. Keep artwork IDs unique
// across editions so an older saved bag cannot be mistaken for a new artwork.
// opensAt is optional: without it the edition is treated as opening one month before closesAt.
// portrait:true marks vertical photographs so the room hangs them upright. year is optional (left out when unknown).
globalThis.chiefPaperEditionData={
  opensAt:'2026-12-24T00:00:00+02:00',
  closesAt:'2027-01-25T23:59:59+02:00',
  sizes:['30 × 40 cm','50 × 70 cm'],
  works:[
    {id:227,title:'The House of the Sun',titleHe:'הבית של השמש',image:'assets/paper-21-the-house-of-the-sun.jpg',portrait:true,prices:[249,399]},
    {id:228,title:'Sublet',titleHe:'סאבלט',image:'assets/paper-22-sublet.jpg',portrait:true,prices:[249,399]},
    {id:229,title:'Protected Tenant',titleHe:'דייר מוגן',image:'assets/paper-23-protected-tenant.jpg',portrait:true,prices:[249,399]},
    {id:230,title:'The Elephant in the Room',titleHe:'הפיל שבחדר',image:'assets/paper-24-the-elephant-in-the-room.jpg',portrait:true,prices:[249,399]},
    {id:231,title:'Last One Out, Lights Off',titleHe:'האחרון שיוצא מכבה את האור',image:'assets/paper-25-last-one-out-lights-off.jpg',prices:[249,399]},
    {id:232,title:'Say Cheese',titleHe:'תגידו צ׳יז',image:'assets/paper-26-say-cheese.jpg',prices:[249,399]},
    {id:233,title:'Blood Orange',titleHe:'תפוז דם',image:'assets/paper-27-blood-orange.jpg',portrait:true,prices:[249,399]},
    {id:234,title:'Front Row',titleHe:'שורה ראשונה',image:'assets/paper-28-front-row.jpg',portrait:true,prices:[249,399]}
  ]
};
