import { Category, Word } from './Types';

// Afrikaans language content + translation
export const CATEGORIES: Category[] = [
    {
        id: 'greetings',
        title: 'Greetings',
        words: [
            { id: 'g1', afrikaans: 'Hallo', english: 'Hello'},
            { id: 'g2', afrikaans: 'Goeie môre', english: 'Good morning'},
            { id: 'g3', afrikaans: 'Goeie nag', english: 'Good night'},
            { id: 'g4', afrikaans: 'Dankie', english: 'Thank you'},
            { id: 'g5', afrikaans: 'Asseblief', english: 'Please'},
            { id: 'g6', afrikaans: 'Totsiene', english: 'Goodbye'},
            { id: 'g7', afrikaans: 'How gaan dit?', english: 'How are you?'},

        ],
    },
    {
        id: 'numbers',
        title: 'Numbers',
        words: [
            { id: 'n1', afrikaans: 'Een', english: 'One' },
            { id: 'n2', afrikaans: 'Twee', english: 'Two' },
            { id: 'n3', afrikaans: 'Drie', english: 'Three' },
            { id: 'n4', afrikaans: 'Vier', english: 'Four' },
            { id: 'n5', afrikaans: 'Vyf', english: 'Five' },
            { id: 'n6', afrikaans: 'Ses', english: 'Six' },
            { id: 'n7', afrikaans: 'Sewe', english: 'Seven' },
            { id: 'n8', afrikaans: 'Agt', english: 'Eight' },
            { id: 'n9', afrikaans: 'Nege', english: 'Nine' },
            { id: 'n10', afrikaans: 'Tien', english: 'Ten' },
        ],
    },
    {
        id: 'food',
        title: 'Food & Drink',
        words: [
            { id: 'f1', afrikaans: 'Brood', english: 'Bread' },
            { id: 'f2', afrikaans: 'Melk', english: 'Milk' },
            { id: 'f3', afrikaans: 'Water', english: 'Water' },
            { id: 'f4', afrikaans: 'Koffie', english: 'Coffee' },
            { id: 'f5', afrikaans: 'Appel', english: 'Apple' },
            { id: 'f6', afrikaans: 'Kaas', english: 'Cheese' },
            { id: 'f7', afrikaans: 'Vleis', english: 'Meat' },
        ],
    },
];

// Every word in one list which is used for wrong answers
export const ALL_WORDS: Word[] = CATEGORIES.flatMap((c) => c.words);