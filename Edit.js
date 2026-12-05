import React, { useState } from 'react';
import { Alert, View, Button, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.name);
    const [note, setNote] = useState(route.params.note);
    const [cost, setCost] = useState(String(route.params.cost));
    const [type, setType] = useState(route.params.type);
    const [category, setCategory] = useState(route.params.category);

    let mydata = JSON.parse(route.params.datastring);

    const setData = async (value) => {
        await AsyncStorage.setItem('listdata', value);
        navigation.navigate('Home');
    };

    let categoryItems;
    if (type === 'Income') {
        categoryItems = <Picker.Item label="INCOME" value="INCOME" />;
    } else {
        categoryItems = [
            <Picker.Item label="FOOD & DRINKS" value="FOOD & DRINKS" />,
            <Picker.Item label="TRANSPORT" value="TRANSPORT" />,
            <Picker.Item label="BILLS & SUBSCRIPTIONS" value="BILLS & SUBSCRIPTIONS" />,
            <Picker.Item label="HOBBIES & ENTERTAINMENT" value="HOBBIES & ENTERTAINMENT" />,
            <Picker.Item label="OTHERS" value="OTHERS" />,
        ];
    }

    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>Edit Income / Expense</Text>

            <Text style={styles.label}>Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Note:</Text>
            <TextInput
                style={styles.input}
                multiline={true}
                value={note}
                onChangeText={(text) => setNote(text)}
            />

            <Text style={styles.label}>Cost:</Text>
            <TextInput
                style={styles.input}
                value={cost}
                onChangeText={(text) => setCost(text)}
            />

            <Text style={styles.label}>Type:</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={type}
                    style={{ color: '#FFFFFF' }}
                    onValueChange={(value) => {
                        setType(value);
                        if (value === 'Income') {
                            setCategory('INCOME');
                        } else if (value === 'Expense') {
                            setCategory('FOOD & DRINKS');
                        }
                    }}
                >
                    <Picker.Item label="Expense" value="Expense" />
                    <Picker.Item label="Income" value="Income" />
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

            <View style={styles.buttonRow}>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let oldIndexNum = 1;
                            if (route.params.category === 'INCOME') {
                                oldIndexNum = 0;
                            } else if (route.params.category === 'FOOD & DRINKS') {
                                oldIndexNum = 1;
                            } else if (route.params.category === 'TRANSPORT') {
                                oldIndexNum = 2;
                            } else if (route.params.category === 'BILLS & SUBSCRIPTIONS') {
                                oldIndexNum = 3;
                            } else if (route.params.category === 'HOBBIES & ENTERTAINMENT') {
                                oldIndexNum = 4;
                            } else if (route.params.category === 'OTHERS') {
                                oldIndexNum = 5;
                            }

                            let newIndexNum = 1;
                            if (category === 'INCOME') {
                                newIndexNum = 0;
                            } else if (category === 'FOOD & DRINKS') {
                                newIndexNum = 1;
                            } else if (category === 'TRANSPORT') {
                                newIndexNum = 2;
                            } else if (category === 'BILLS & SUBSCRIPTIONS') {
                                newIndexNum = 3;
                            } else if (category === 'HOBBIES & ENTERTAINMENT') {
                                newIndexNum = 4;
                            } else if (category === 'OTHERS') {
                                newIndexNum = 5;
                            }

                            let updatedItem = {
                                name: name,
                                note: note,
                                cost: cost,
                                type: type,
                            };

                            if (oldIndexNum === newIndexNum) {
                                mydata[oldIndexNum].data[route.params.index] = updatedItem;
                            } else {
                                mydata[oldIndexNum].data.splice(route.params.index, 1);
                                mydata[newIndexNum].data.push(updatedItem);
                            }

                            let stringdata = JSON.stringify(mydata);
                            setData(stringdata);
                        }}
                    />
                </View>

                <View style={styles.buttonWrapper}>
                    <Button
                        title="Delete"
                        color="red"
                        onPress={() => {
                            let indexnum = 1;
                            if (route.params.category === 'INCOME') {
                                indexnum = 0;
                            } else if (route.params.category === 'FOOD & DRINKS') {
                                indexnum = 1;
                            } else if (route.params.category === 'TRANSPORT') {
                                indexnum = 2;
                            } else if (route.params.category === 'BILLS & SUBSCRIPTIONS') {
                                indexnum = 3;
                            } else if (route.params.category === 'HOBBIES & ENTERTAINMENT') {
                                indexnum = 4;
                            } else if (route.params.category === 'OTHERS') {
                                indexnum = 5;
                            }

                            Alert.alert('Are you sure?', '', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        mydata[indexnum].data.splice(route.params.index, 1);
                                        let stringdata = JSON.stringify(mydata);
                                        setData(stringdata);
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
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
    buttonRow: {
        flexDirection: 'row',
        marginTop: 8,
    },
    buttonWrapper: {
        flex: 1,
        marginHorizontal: 6,
    },
});

export default Edit;