// This is one vocabulary word
export type Word ={
    id: string;
    afrikaans: string;
    english: string;
};

// This is a topic that groups words together
export type Category = {
    id: string;
    title: string;
    words: Word[];
};

// The screens in the app and the params that each screen needs
export type RootStackParamList = {
    Home: undefined;
    Flashcards: { categoryId: string };
    Quiz: { categoryId: string };
};