
import { View, Text, TouchableOpacity, Pressable, TouchableNativeFeedback } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import { colors, fonts, icons } from '../../utils';
import { routes } from '../routes';
import { Description } from '../../components/Typography';
import Accounts from '../../screens/Account';
import JobList from '../../screens/Jobs/JobList';

const BottomTabs = () => {

	const Tab = createBottomTabNavigator();


	return (
		<Tab.Navigator
			// android_ripple={null}
			screenOptions={{
				tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
				headerShown: false,
				tabBarLabelStyle: {
					fontSize: 12,
					fontFamily: fonts.medium
				},
				tabBarStyle: {
					backgroundColor: colors.primary
				},
				tabBarActiveTintColor: colors.white,
				tabBarInactiveTintColor: "#7E818F",
			}}>

			<Tab.Screen
				name={routes.dashboardTab} component={Dashboard}
				options={{
					title: "Home",
					tabBarIcon: ({ color }) => icons.home(color),
					tabBarLabel: ({ color, children }) =>
						<Description style={{ marginTop: 2 }} fontFamily={"B"} color={color} >{children}</Description>
				}}
			/>


			<Tab.Screen
				name={routes.jobs} component={JobList}
				options={{
					title: "Jobs",
					tabBarIcon: ({ color }) => icons.job(color),
					tabBarLabel: ({ focused, color, children }) =>
						<Description style={{ marginTop: 2 }} fontFamily={"B"} color={color} >{children}</Description>
				}}
			/>

			<Tab.Screen
				name={routes.account} component={Accounts}
				options={{
					title: "Account",
					tabBarIcon: ({ focused }) => <View>
						<View style={{ height: 30, width: 30, borderRadius: 15, overflow: "hidden" }}>
							{icons.profile(30)}
						</View>
						<View style={{
							position: "absolute",
							bottom: 0,
							right: -5,
							backgroundColor: focused ? colors.white : "#7E818F",
							padding: 2,
							borderRadius: 50,
						}}>
							{icons.menu((focused ? colors.black : colors.white), 10)}
						</View>
					</View>,
					tabBarLabel: ({ focused, color, children }) =>
						<Description style={{ marginTop: 2 }} fontFamily={focused ? "B" : "B"} color={color} >{children}</Description>
				}}

			/>

		</Tab.Navigator>
	)
}

export default BottomTabs

