const datasource = [
    {
        title: 'INCOME',
        iconName: 'piggy-bank',
        iconColor: 'gold',
        bgColor: 'darkblue',
        headerTextColor: 'gold',
        data: [
            {
                name: 'Allowance',
                note: 'Monthly allowance',
                cost: 200,
                type: 'Income',
            },
        ],
    },
    {
        title: 'FOOD & DRINKS',
        iconName: 'utensils',
        iconColor: '#FEF2F2',
        bgColor: '#7F1D1D',
        headerTextColor: '#FEF2F2',
        data: [
            {
                name: 'Cai Fan',
                note: '2 veg + 1 meat at canteen',
                cost: 4.5,
                type: 'Expense',
            },
        ],
    },
    {
        title: 'TRANSPORT',
        iconName: 'train-subway',
        iconColor: '#6EE7B7',
        bgColor: '#064E3B',
        headerTextColor: '#6EE7B7',
        data: [
            {
                name: 'MRT Top-Up',
                note: 'EZ-Link / concession top-up',
                cost: 15,
                type: 'Expense',
            },
        ],
    },
    {
        title: 'BILLS & SUBSCRIPTIONS',
        iconName: 'file-invoice-dollar',
        iconColor: '#E9D5FF',
        bgColor: '#3B0764',
        headerTextColor: '#E9D5FF',
        data: [
            {
                name: 'Phone Plan',
                note: 'Monthly mobile line',
                cost: 15,
                type: 'Expense',
            },
        ],
    },
    {
        title: 'HOBBIES & ENTERTAINMENT',
        iconName: 'gamepad',
        iconColor: '#FFEDD5',
        bgColor: '#7C2D12',
        headerTextColor: '#FFEDD5',
        data: [
            {
                name: 'Indie Game',
                note: 'Weekend sale purchase',
                cost: 18,
                type: 'Expense',
            },
        ],
    },
    {
        title: 'OTHERS',
        iconName: 'boxes-stacked',
        iconColor: '#38BDF8',
        bgColor: '#1F2937',
        headerTextColor: '#38BDF8',
        data: [
            {
                name: 'Stationery',
                note: 'Pens and notebooks',
                cost: 6,
                type: 'Expense',
            },
        ],
    },
];

export { datasource };