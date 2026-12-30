import { StyleSheet } from "react-native";

// Creating global variables for colours
export const COLORS = {
    background: '#fff8ee',
    primary: '#e07a2f',
    card: '#ffffff',
    text: '#2b2b2b',
    muted: '#777777',
    correct: '#bfe8c9',
    wrong: '#f3c0c0',
};

//Spacing and radius
export const SPACING = { sm: 8, md: 16, lg: 24 };
export const RADIUS = { md: 12, lg: 20 };

export const styles = StyleSheet.create({

    // Layout
    constainer: { 
        flexGrow: 1, 
        padding: SPACING.md , 
        backgroundColor: 
        COLORS.background 
    },

    centered: { 
        flex: 1, 
        padding: SPACING.md, 
        backgroundColor: COLORS.background, 
        justifyContent: 'center'
    },

    // Text styling
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },

    subtitle: {
        fontSize: 16,
        color: COLORS.muted,
        marginBottom: SPACING.md,
    },

    progressText: {
        fontSize: 14,
        color: COLORS.muted,
        textAlign: 'center',
        marginBottom: SPACING.md
    },

    // Styling topic cards on home screen
    card: {
        backgroundColor: COLORS.card,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
    },

    cardTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.sm
    },

    // Styling Buttons
    button: {
        backgroundColor: COLORS.primary,
        padding: 14,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        marginTop: SPACING.sm
    },

    buttonSecondary: {
        backgroundColor: COLORS.card,
        borderWidth: 2,
        borderColor: COLORS.primary,
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },

    buttonTextSecondary: {
        color: COLORS.primary
    },

    // Styling stat bar
    statWrap: {
        marginBottom: SPACING.sm,
    },

    statLabel: {
        fontSize: 14,
        color: COLORS.muted,
        marginBottom: 4,
    },

    statTrack: {
        height: 10,
        backgroundColor: COLORS.track,
        borderRadius: 5,
        overflow: 'hidden',
    },

    statFill: {
        height: 10,
        backgroundColor: COLORS.primary,
    },

    // Styling Flashcards
    flashcard: {
        backgroundColor: COLORS.card,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        minHeight: 220,
        justifyContent: 'center', 
        alignItems: 'center', 
        marginBottom: SPACING.md
    },
    
    flashcardText: {
        fontSize: 34, 
        fontWeight: 'bold', 
        color: COLORS.text, 
        textAlign: 'center'
    },

    flashcardHint: {
        fontSize: 14, 
        color: COLORS.muted, 
        marginTop: SPACING.md 
    },

    // Quiz options
    option: {
        backgroundColor: COLORS.card, 
        padding: 14, 
        borderRadius: RADIUS.md, 
        marginTop: SPACING.sm, 
        borderWidth: 1, 
        borderColor: COLORS.track 
    },

    optionText: {
        fontSize: 16, 
        color: COLORS.text
    },

    optionCorrect: {
        backgroundColor: COLORS.correct 
    },

    optionWrong: {
        backgroundColor: COLORS.wrong 
    },
    
})
