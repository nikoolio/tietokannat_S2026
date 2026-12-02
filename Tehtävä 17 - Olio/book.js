const book = {
    bookArray:[
        {'id_book':1, 'name':"Vartijat hoi!", 'author': "Terry Pratchett", 'isbn': null},
    {'id_book':2, 'name':"Valkoparta Karjupukki", 'author': "Terry Pratchett", 'isbn': null},
    {'id_book':3, 'name':"Viikatemies", 'author': "Terry Pratchett", 'isbn': null}
],
getAllBooks:function() {
    console.log(this.bookArray);
},
getOneBook(x){
    console.log(this.bookArray[x]);
},
addBook(id_book, name, author, isbn){
    this.bookArray.push({'id_book':id_book, 'name':name, 'author':author, 'isbn':isbn});
}
};

book.addBook(book.bookArray.length+1, "Noitia maisemissa", "Terry Pratchett", null);
book.getAllBooks();
book.getOneBook(3);