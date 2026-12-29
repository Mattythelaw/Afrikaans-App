import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainScreen from './components/MainScreen';
import FlashcardScreen from './components/FlashcardScreen';
import QuizScreen from './components/QuizScreen';
import { RootStackParamList } from './components/Types';

// Declaring the navigator outside the component
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={MainScreen} options={{ title: 'Leer Afrikaans' }}/>
                <Stack.Screen name="Flashcards" component={FlashcardScreen} />
                <Stack.Screen name="Quiz" component={QuizScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}