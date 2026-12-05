import React, {useState} from 'react';
import {StatusBar} from 'expo-status-bar';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    SectionList,
    Alert,
    Button,
} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {datasource} from './Data';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem('listdata');
        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };

    getData();

    const renderItem = ({item, section, index}) => {
        const isIncome = item.type === 'Income';
        let costColor = '#F87171';
        let sign = '-';

        if (isIncome) {
            costColor = '#4ADE80';
            sign = '+';
        }

        return (
            <TouchableOpacity
                style={styles.itemRow}
                onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate('Edit', {
                        index: index,
                        category: section.title,
                        name: item.name,
                        note: item.note,
                        cost: item.cost,
                        type: item.type,
                        datastring: datastr,
                    });
                }}
            >
                <View style={styles.nameContainer}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemNote}>{item.note}</Text>
                </View>
                <Text style={[styles.itemCost, {color: costColor}]}>{sign} ${item.cost}</Text>
            </TouchableOpacity>
        );
    };

    const renderSectionHeader = ({section}) => {
        return (
            <View style={[styles.headerContainer, {backgroundColor: section.bgColor}]}>
                <FontAwesome6
                    name={section.iconName}
                    size={16}
                    color={section.iconColor}
                />
                <Text style={[styles.headerText, {color: section.headerTextColor}]}>
                    {' '}
                    {section.title}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.topBannerButton}
                onPress={() => {
                    let income = 0;
                    let expense = 0;

                    for (let i = 0; i < mydata.length; i++) {
                        for (let j = 0; j < mydata[i].data.length; j++) {
                            if (mydata[i].data[j].type === 'Income') {
                                income = income + Number(mydata[i].data[j].cost);
                            } else {
                                expense = expense + Number(mydata[i].data[j].cost);
                            }
                        }
                    }

                    let statusText = '';
                    if (income > expense) {
                        let surplus = income - expense;
                        statusText = 'You have a Surplus of $' + surplus;
                    } else if (expense > income) {
                        let deficit = expense - income;
                        statusText = 'You have a Deficit of $' + deficit;
                    } else {
                        statusText = 'You have a Surplus of $0';
                    }

                    Alert.alert(
                        'Summary',
                        'Total Income:$' + income + '\n' +
                        'Total Expense:$' + expense + '\n' +
                        statusText
                    );
                }}
            >
                <Text style={styles.topBannerText}>Expense & Income Tracker</Text>
            </TouchableOpacity>

            <SectionList
                sections={mydata}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />

            <Button
                title="Add Income/Expenses"
                onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Add", {datastring:datastr});
                }}
            />

            <StatusBar/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingTop: 36,
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    topBannerButton: {
        backgroundColor: '#1E293B',
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#475569',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    topBannerText: {
        color: '#F8FAFC',
        fontSize: 16,
        fontWeight: 'bold',
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40,
        borderWidth: 1,
        borderColor: '#334155',
        borderRadius: 10,
        marginTop: 12,
        marginBottom: 6,
    },
    headerText: {
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 0.4,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1E293B',
        borderWidth: 1,
        borderColor: '#334155',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginTop: 6,
    },
    nameContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemName: {
        color: '#F1F5F9',
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemNote: {
        color: '#94A3B8',
        fontSize: 12,
        textAlign: 'center',
        marginTop: 4,
    },
    itemCost: {
        color: '#F8FAFC',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Home;