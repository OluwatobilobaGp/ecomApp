import React from 'react'
import { StyleSheet, Text, View } from 'react-native';

type GreetingProps={
  name:string;
  age? :number; // optional property
};

export default function Greeting({name, age}:GreetingProps) {
  return (
    <Text>
      Hello, {name}! You are {age} years old.
    </Text>
  )
}
