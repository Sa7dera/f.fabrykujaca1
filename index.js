function createBook(title, author, pages) {

    return {

        title,

        author,

        pages,



        read: function() {

            console.log('Czytam książkę');

        }

    };

}



Kupa = createBook("kupa", "Olek", 5);
Marian = createBook("marian", "Maria", 3);
// odp. bo to krotkie