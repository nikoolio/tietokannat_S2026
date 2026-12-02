const bookArray=[
    {'id_book':1, 'name':"Vartijat hoi!", 'author': "Terry Pratchett", 'isbn': null},
    {'id_book':2, 'name':"Valkoparta Karjupukki", 'author': "Terry Pratchett", 'isbn': null},
    {'id_book':3, 'name':"Viikatemies", 'author': "Terry Pratchett", 'isbn': null}
    
];
console.log("Taulukon tyyppi: "+typeof(bookArray));
console.log("Taulukon kaikki arvot:"+bookArray);
console.log("Taulukon ensimmäisen kirjan kaikki tiedot:"+bookArray[0]);
console.log("Taulukon ensimmäisen kirjan nimi:"+bookArray[0].name);
console.log("TAulukon pituus: "+bookArray.length);
console.log("Taulukon kaikkien kirjojen nimet:");
for(i=0; i<bookArray.length;i++)
{
    console.log(bookArray[i].name);
}

