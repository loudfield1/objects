// (Array) -> Object
// Takes an array and returns and object where each key is the index of the
// array and each value is the value.
// Example: [1, 2, 3] -> { "0": 1, "1": 2, "2": 3 }
function arrayToObject(arr) {
    let obj = {};
    for (let i = 0; i < arr.length; i++) {
        obj[i] = arr[i];
    }
    return obj;
}


// (String) -> Object
// Return a dictionary of  inventory items encoded in the provided string.
// An Item is an object with 3 keys:
//     - 'name'
//     - 'paid' - price we paid
//     - 'charging' - price we're charging
// The provided string seperates each item with a newline and each piece of an
// item with a tab.
function readInventory(inventoryStr) {
    let inventory = {};

    if (inventoryStr === '') {
        return inventory;
    }

    let items = inventoryStr.split('\n');

    for (let i = 0; i < items.length; i++) {
        let parts = items[i].split('\t');

        let name = parts[0];
        let paid = Number(parts[1]);
        let charging = Number(parts[2]);

        inventory[name] = {
            name: name,
            paid: paid,
            charging: charging
        };
    }

    return inventory;
}

// (Object) -> Bool
// Takes input in the same format as the output of "readInventory" and returns
// true if there are no items that cost more than $1.
function isDollarStore(inventory) {
    for (let item in inventory) {
        if (inventory[item].price > 1) {
            return false;
        }
    }

    return true;
}


function Movie(title, director, genre, cast) {
    this.title = title;
    this.director = director;
    this.genre = genre;
    this.cast = cast;

    this.toString = function () {
        let result = 'Title: ' + this.title + '\n';
        result += 'Director: ' + this.director + '\n';
        result += 'Genre: ' + this.genre + '\n';
        result += 'Cast:\n';

        for (let actor of this.cast) {
            result += '- ' + actor + '\n';
        }

        return result.slice(0, -1);
    };

    this.equals = function (otherMovie) {
        return (
            this.title === otherMovie.title &&
            this.director === otherMovie.director &&
            this.genre === otherMovie.genre &&
            JSON.stringify(this.cast) === JSON.stringify(otherMovie.cast)
        );
    };
}


function FMDB(movies) {
    this.movies = movies;

    this.moviesByCastMember = function (castMember) {
        return this.movies.filter(function (movie) {
            return movie.cast.includes(castMember);
        });
    };

    this.moviesByDirector = function (director) {
        return this.movies.filter(function (movie) {
            return movie.director === director;
        });
    };
}