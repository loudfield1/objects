
describe('arrayToObject', function() {
  it('[1, 2, 3] becomes { "0": 1, "1": 2, "2": 3 }', function() {
    expect(arrayToObject([1, 2, 3])).toEqual({ "0": 1, "1": 2, "2": 3 });
  });

  it('["it"] becomes { "0": "it" }', function() {
    expect(arrayToObject(["it"])).toEqual({ "0": "it" });
  });

  it('[] becomes {}', function() {
    expect(arrayToObject([])).toEqual({});
  });
});

describe('readInventory', function() {
    it('the empty string should produce an empty inventory', function() {
        expect(readInventory('')).toEqual({});
    });

    it('soft drink example', function() {
        expect(
            readInventory('Coke\t0.40\t1.00\nTab\t0.54\t1.49')
        ).toEqual({
            Coke: { name: 'Coke', paid: 0.4, charging: 1.0 },
            Tab: { name: 'Tab', paid: 0.54, charging: 1.49 }
        });
    });

    it('chips, pizza, and coke', function() {
        expect(
            readInventory(
                'Chips\t0.5\t1.25\nPizza\t3.00\t5.00\nCoke\t0.4\t1.0'
            )
        ).toEqual({
            Chips: { name: 'Chips', paid: 0.5, charging: 1.25 },
            Pizza: { name: 'Pizza', paid: 3.0, charging: 5.0 },
            Coke: { name: 'Coke', paid: 0.4, charging: 1.0 }
        });
    });
});

describe('isDollarStore', function() {
    it('a store without any items is a dollar store', function() {
        expect(isDollarStore({})).toEqual(true);
    });

    it('a store with items above $1 is not a dollar store', function() {
        expect(
            isDollarStore({
                Regular: { name: 'Regular', price: 2.1, quantity: 500 },
                'Mid Grade': { name: 'Mid Grade', price: 2.4, quantity: 350 },
                Premium: { name: 'Premium', price: 2.7, quantity: 400 }
            })
        ).toEqual(false);
    });

    it('a store with any items above $1 is not a dollar store', function() {
        expect(
            isDollarStore({
                Chips: { name: 'Chips', price: 0.75, quantity: 24 },
                Coke: { name: 'Coke', price: 0.6, quantity: 12 },
                Car: { name: 'Car', price: 6000.0, quantity: 1 }
            })
        ).toEqual(false);
    });

    it('a store with all items <= $1 is a dollar store', function() {
        expect(
            isDollarStore({
                Chips: { name: 'Chips', price: 0.75, quantity: 24 },
                Coke: { name: 'Coke', price: 0.6, quantity: 12 },
                Can: { name: 'Can', price: 0.06, quantity: 1 }
            })
        ).toBe(true);
    });
});

describe('Movie', function() {
    it('has a title, director, genre, and cast list', function() {
        const m = new Movie(
            'some title',
            'a director',
            'summer flick',
            ['some', 'actors', 'and', 'actresses']
        );
        expect(m.title).toEqual('some title');
        expect(m.director).toEqual('a director');
        expect(m.genre).toEqual('summer flick');
        expect(m.cast).toEqual(['some', 'actors', 'and', 'actresses']);
    });

    it('can be turned into a human-readable string', function() {
        const m = new Movie(
            'some title',
            'a director',
            'summer flick',
            ['some', 'actors', 'and', 'actresses']
        );
        expect(m.toString()).toEqual(
            'Title: some title\n' +
                'Director: a director\n' +
                'Genre: summer flick\n' +
                'Cast:\n' +
                '- some\n' +
                '- actors\n' +
                '- and\n' +
                '- actresses'
        );
    });

    it('equals another movie with the same attributes', function() {
        expect(
            new Movie('a', 'b', 'c', ['d', 'e', 'f']).equals(
                new Movie('a', 'b', 'c', ['d', 'e', 'f'])
            )
        ).toEqual(true);
    });

    it("doesn't equal another movie with the different attributes", function() {
        expect(
            new Movie('a', 'b', 'c', ['d', 'e', 'f']).equals(
                new Movie('g', 'h', 'i', ['d', 'e', 'f'])
            )
        ).toEqual(false);
    });
});

describe('FMDB', function() {
    const movies = [
        new Movie('title1', 'dir1', 'genre1', ['a1', 'a2', 'a3']),
        new Movie('title2', 'dir2', 'genre1', ['a3', 'a2', 'a4']),
        new Movie('title3', 'dir1', 'genre2', ['a2', 'a4'])
    ];
    const fmdb = new FMDB(movies);

    it('has a list of movies', function() {
        expect(fmdb.movies).toEqual(movies);
    });

    describe('searcing by cast member', function() {
        it('a1 was only in title1', function() {
            expect(fmdb.moviesByCastMember('a1')).toEqual([movies[0]]);
        });

        it('a2 was in all 3 titles', function() {
            expect(fmdb.moviesByCastMember('a2')).toEqual(movies);
        });

        it('nate has never been in a movie', function() {
            expect(fmdb.moviesByCastMember('nate')).toEqual([]);
        });
    });

    describe('searching by director', function() {
        it('dir1 directected title1 and title3', function() {
            expect(fmdb.moviesByDirector('dir1')).toEqual([
                movies[0],
                movies[2]
            ]);
        });

        it('dir2 directed title2', function() {
            expect(fmdb.moviesByDirector('dir2')).toEqual([movies[1]]);
        });

        it('nate has never directed a movie', function() {
            expect(fmdb.moviesByDirector('nate')).toEqual([]);
        });
    });
});