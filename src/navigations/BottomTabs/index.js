
import { View, Text, TouchableOpacity, Pressable, TouchableNativeFeedback, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import { IMG_URL, colors, fonts, icons } from '../../utils';
import { routes } from '../routes';
import { Description, Regular } from '../../components/Typography';
import Accounts from '../../screens/Account';
import JobList from '../../screens/Jobs/JobList';
import { useSelector } from 'react-redux';
import { selectUser } from '../../redux/reducers/userSlices';
import FastImage from 'react-native-fast-image';

const BottomTabs = ({ navigation, route }) => {

	const Tab = createBottomTabNavigator();
	const { user } = useSelector(selectUser);

	return (
		<Tab.Navigator
			initialRouteName={route?.params?.route || routes.dashboardTab}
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
						{user?.logo == "" ?
							<View style={{ height: 30, width: 30, borderRadius: 15, overflow: "hidden", backgroundColor: colors.white + '90', alignItems: 'center', justifyContent: 'center' }}>
								<Regular>R</Regular>
							</View> :
							<FastImage source={{ uri: IMG_URL + user?.image }} style={{ height: 30, width: 30, borderRadius: 100 }} />
						}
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

