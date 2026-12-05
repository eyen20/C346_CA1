import React, { useState } from 'react';
import { View, Button, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Add = ({ navigation, route }) => {
    const [name, setName] = useState('');
    const [note, setNote] = useState('');
    const [cost, setCost] = useState('');
    const [type, setType] = useState('Expense');
    const [category, setCategory] = useState('FOOD & DRINKS');

    const setData = async (value) => {
        await AsyncStorage.setItem('listdata', value);
        navigation.navigate('Home');
    };

    let categoryItems;
    if (type === "Income") {
        categoryItems = <Picker.Item label="INCOME" value="INCOME"/>;
    } else {
        categoryItems = [
            <Picker.Item label="FOOD & DRINKS" value="FOOD & DRINKS"/>,
            <Picker.Item label="TRANSPORT" value="TRANSPORT"/>,
            <Picker.Item label="BILLS & SUBSCRIPTIONS" value="BILLS & SUBSCRIPTIONS"/>,
            <Picker.Item label="HOBBIES & ENTERTAINMENT" value="HOBBIES & ENTERTAINMENT"/>,
            <Picker.Item label="OTHERS" value="OTHERS"/>,
        ];
    }

    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>Add Income / Expense</Text>

            <Text style={styles.label}>Name:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Note:</Text>
            <TextInput
                style={styles.input}
                multiline={true}
                onChangeText={(text) => setNote(text)}
            />

            <Text style={styles.label}>Cost:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setCost(text)}
            />

            <Text style={styles.label}>Type:</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={type}
                    style={{ color: '#FFFFFF'}}
                    onValueChange={(value) => {
                        setType(value);
                        if (value === 'Income') {
                            setCategory('INCOME');
                        } else if (value === 'Expense') {
                            setCategory('FOOD & DRINKS'); }
                    }}
                >
                    <Picker.Item label="Expense" value="Expense"/>
                    <Picker.Item label="Income" value="Income"/>
                </Picker>
            </View>

            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={category}
                    enabled={type !== 'Income'}
                    style={{ color: '#FFFFFF' }}
                    onValueChange={(value) => setCategory(value)}
                >
                    {categoryItems}
                </Picker>
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Submit"
                    onPress={() => {
                        let mydata = JSON.parse(route.params.datastring);
                        let item = {
                            name: name,
                            note: note,
                            cost: cost,
                            type: type,
                        };
                        let indexnum = 1;

                        if (category === 'INCOME') {
                            indexnum = 0;
                        } else if (category === 'FOOD & DRINKS') {
                            indexnum = 1;
                        } else if (category === 'TRANSPORT') {
                            indexnum = 2;
                        } else if (category === 'BILLS & SUBSCRIPTIONS') {
                            indexnum = 3;
                        } else if (category === 'HOBBIES & ENTERTAINMENT') {
                            indexnum = 4;
                        } else if (category === 'OTHERS') {
                            indexnum = 5;
                        }

                        mydata[indexnum].data.push(item);
                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                    }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingTop: 40,
        paddingHorizontal: 18,
    },
    headerText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#F8FAFC',
        textAlign: 'center',
        marginBottom: 16,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#E2E8F0',
        marginBottom: 4,
    },
    input: {
        backgroundColor: '#334155',
        color: '#F8FAFC',
        borderWidth: 1.5,
        borderColor: '#64748B',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
        marginBottom: 12,
    },
    pickerContainer: {
        backgroundColor: '#334155',
        borderWidth: 1.5,
        borderColor: '#64748B',
        borderRadius: 8,
        marginBottom: 12,
    },
    buttonContainer: {
        marginTop: 8,
    },
});

export default Add;