import {
  View,
  TouchableOpacity,
  Image,
  Text,
  Alert,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import RootView from '../../components/RootView';
import { IMG_URL, colors, icons } from '../../utils';
import { Heading, Regular, Title } from '../../components/Typography';
import { Row } from '../../UIComponents/FlexViews';
import { routes } from '../../navigations/routes';
import MyHeader from '../../components/MyHeader';
import { storage } from '../../functions/mmkv';
import { LOGOUT } from '../../DAL';
import { useSelector } from 'react-redux';
import { selectUser } from '../../redux/reducers/userSlices';
import MyLoader from '../../components/MyLoading';
import FastImage from 'react-native-fast-image';
import MyImage from '../../components/MyImage';
import { selectSettings } from '../../redux/reducers/settingSlice';
import ImageZoomer from '../../components/ImageZoomer';

const Accounts = ({ navigation }) => {
  const { user } = useSelector(selectUser);
  console.log('User', user);
  const { privacyURL, termsURL } = useSelector(selectSettings);
  const [loading, setLoading] = useState(false);
  const [selectedImg, setSelectedImg] = useState({
    isVisible: false,
    img: null,
    index: 0,
  });

  const headerView = () => {
    return (
      <Pressable
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 15,
          zIndex: 1,
        }}>
        {!!user?.image ? (
          <Pressable
            onPress={() => setSelectedImg({ isVisible: true, img: user?.image })}>
            <MyImage
              source={{ uri: IMG_URL + user?.image }}
              style={{ height: 90, width: 90 }}
              imageStyle={{ borderRadius: 45 }}
            />
          </Pressable>
        ) : (
          <View
            style={{
              height: 90,
              width: 90,
              borderRadius: 45,
              backgroundColor: colors.secondary + '50',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Title fontSize={30}>
              {user?.first_name[0] + user?.last_name[0]}
            </Title>
          </View>
        )}
        <Heading style={{ marginTop: 5 }}>
          {user?.first_name + ' ' + user?.last_name}
        </Heading>
        <Regular>{user?.email}</Regular>
      </Pressable>
    );
  };

  // logout alert
  const logoutAlert = () => {
    Alert.alert('Alert', 'Are you sure you want to logout?', [
      { text: 'No' },
      {
        text: 'Yes',
        style: 'destructive',
        onPress: () => {
          setLoading(true);
          LOGOUT({}).then(_ => {
            setLoading(false);
            storage.getAllKeys().map(el => storage.delete(el));
            navigation.reset({
              index: 0,
              routes: [{ name: routes.login }],
            });
          });
        },
      },
    ]);
  };

  // seperator view
  const seperatorView = () => {
    return (
      <View
        style={{
          width: '100%',
          height: 0.5,
          backgroundColor: colors.separator,
          marginVertical: 10,
        }}
      />
    );
  };
  const options = [
    {
      title: 'Edit Profile',
      icon: icons.person,
      action: () => navigation.navigate(routes.editProfile),
    },
    {
      title: 'Change Password',
      icon: icons.lock2,
      action: () => navigation.navigate(routes.changePass),
    },
    {
      title: 'Earnings',
      icon: icons.cash,
      action: () => navigation.navigate(routes.earnings),
    },
    {
      title: 'Term of Use',
      icon: icons.shield,
      action: () =>
        navigation.navigate(routes.webView, {
          url: termsURL,
          title: 'Term of Use',
        }),
    },
    {
      title: 'Privacy Policy',
      icon: icons.privacy,
      html: privacy,
      action: () =>
        navigation.navigate(routes.webView, {
          url: privacyURL,
          title: 'Privacy Policy',
        }),
    },
    {
      title: 'Logout',
      icon: icons.logout,
      action: () => {
        logoutAlert();
      },
    },
  ];

  const optionsView = () => {
    return (
      <View
        style={{
          marginTop: 40,
          paddingHorizontal: 10,
          backgroundColor: colors.white,
          borderRadius: 10,
          paddingVertical: 5,
        }}>
        {options.map((el, index) => (
          <View key={index}>
            <TouchableOpacity
              onPress={el.action}
              style={[
                {
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                },
              ]}>
              <Row alignItems="center" justifyContent={'space-between'}>
                <Row alignItems="center">
                  {el.icon(
                    index != 2
                      ? index != options.length - 1
                        ? colors.primary
                        : colors.danger
                      : undefined,
                  )}
                  <Regular
                    fontFamily="B"
                    color={
                      index != options.length - 1 ? undefined : colors.danger
                    }
                    style={{ marginLeft: !el.isSepical ? 10 : 0 }}>
                    {el.title}
                  </Regular>
                </Row>
                {icons.right(
                  index != options.length - 1 ? colors.icon : colors.danger,
                )}
              </Row>
            </TouchableOpacity>
            {/* {index != options.length - 1 && seperatorView()} */}
          </View>
        ))}
      </View>
    );
  };

  return (
    <RootView isInBottomTab>
      <View style={{ marginHorizontal: -10 }}>
        <MyHeader
          title="Profile"
          redDot={user?.unread_notifications_count > 0}
          hideBackButton
          showNotificationIcon
          rightIconOnPress={() => navigation.navigate(routes.notificationList)}
        />
      </View>
      {headerView()}
      {optionsView()}
      <MyLoader enable={loading} />
      <ImageZoomer
        visible={selectedImg.isVisible}
        url={selectedImg.img}
        closeModal={() => {
          setSelectedImg({ isVisible: false, img: null });
        }}
      />
    </RootView>
  );
};

let privacy = `<body style="font-family: Arial, sans-serif; line-height: 1.6; padding: 10px;">

  <h1 style="color: #7163BB;">Privacy Policy</h1>
  <p style="font-size: 14px;">Effective Date: May 23, 2025</p>

  <p style="font-size: 14px;">
    Thank you for using <strong>B2B</strong>. We are committed to protecting your personal information and your right to privacy. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our e-commerce mobile application or website.
  </p>

  <h2 style="color: #7163BB;">1. Information We Collect</h2>
  <ul style="font-size: 14px;">
    <li><strong>Personal Information:</strong> Full name, email address, phone number, shipping/billing address, and payment details.</li>
    <li><strong>Account Credentials:</strong> Username and password (encrypted).</li>
    <li><strong>Usage Data:</strong> Device information, IP address, browser type, pages visited, time spent, crash logs, and diagnostics.</li>
    <li><strong>Cookies and Similar Technologies:</strong> We use cookies, web beacons, and tracking pixels to improve user experience.</li>
    <li><strong>Location Data:</strong> With your consent, we may collect precise location data to offer localized services.</li>
  </ul>

  <h2 style="color: #7163BB;">2. How We Use Your Information</h2>
  <ul style="font-size: 14px;">
    <li>To register your account and manage user authentication</li>
    <li>To process purchases and deliver your orders</li>
    <li>To respond to customer service requests and offer support</li>
    <li>To send important updates, confirmations, or security alerts</li>
    <li>To send marketing messages (only if you’ve opted in)</li>
    <li>To improve app functionality, user experience, and analyze performance</li>
    <li>To detect fraud and prevent unauthorized access</li>
  </ul>

  <h2 style="color: #7163BB;">3. Legal Basis for Processing (GDPR Users)</h2>
  <p style="font-size: 14px;">
    If you are a resident of the European Economic Area (EEA), we process your personal information based on the following legal bases:
  </p>
  <ul style="font-size: 14px;">
    <li>Consent</li>
    <li>Contractual necessity</li>
    <li>Legal obligations</li>
    <li>Legitimate interests (e.g., improving our services, preventing fraud)</li>
  </ul>

  <h2 style="color: #7163BB;">4. Sharing Your Information</h2>
  <p style="font-size: 14px;">
    We may share your information with the following:
  </p>
  <ul style="font-size: 14px;">
    <li>Third-party service providers (payment processors, delivery companies, email platforms)</li>
    <li>Law enforcement or government bodies when required by law</li>
    <li>In connection with a merger, sale, or acquisition of our business</li>
  </ul>

  <h2 style="color: #7163BB;">5. Third-Party Services</h2>
  <p style="font-size: 14px;">
    We may use third-party tools and SDKs, such as Google Analytics, Firebase, or payment gateways. These providers may collect information as described in their own privacy policies.
  </p>

  <h2 style="color: #7163BB;">6. Data Retention</h2>
  <p style="font-size: 14px;">
    We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.
  </p>

  <h2 style="color: #7163BB;">7. Data Security</h2>
  <p style="font-size: 14px;">
    We use encryption, firewalls, and access controls to protect your data. However, no method of transmission over the internet or electronic storage is 100% secure.
  </p>

  <h2 style="color: #7163BB;">8. Your Privacy Rights</h2>
  <p style="font-size: 14px;">
    Depending on your location, you may have the right to:
  </p>
  <ul style="font-size: 14px;">
    <li>Access or correct your personal data</li>
    <li>Request deletion of your data</li>
    <li>Object to processing or restrict use</li>
    <li>Withdraw consent at any time</li>
  </ul>

  <h2 style="color: #7163BB;">9. International Data Transfers</h2>
  <p style="font-size: 14px;">
    Your information may be transferred to and maintained on servers outside of your country. We take appropriate measures to ensure your data is protected in line with this policy.
  </p>

  <h2 style="color: #7163BB;">10. Children’s Privacy</h2>
  <p style="font-size: 14px;">
    Our services are not intended for children under the age of 13, and we do not knowingly collect personal data from them.
  </p>

  <h2 style="color: #7163BB;">11. Changes to This Privacy Policy</h2>
  <p style="font-size: 14px;">
    We may update this Privacy Policy periodically. We encourage you to review this page regularly to stay informed about how we are protecting your data.
  </p>

  <h2 style="color: #7163BB;">12. Contact Us</h2>
  <p style="font-size: 14px;">
    If you have any questions, concerns, or complaints about this Privacy Policy or our data practices, please contact us at:
  </p>
  <p style="font-size: 14px;">
    Email: <a href="mailto:support@b2b.com">support@b2b.com</a><br />
  </p>

</body>`;

let terms = `<body style="font-family: Arial, sans-serif; line-height: 1.6; padding: 10px;">

  <h1 style="color: #7163BB;">Terms of Use</h1>
  <p style="font-size: 14px;">Effective Date: May 23, 2025</p>

  <p style="font-size: 14px;">
    These Terms of Use ("Terms") constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and <strong>B2B Pvt Ltd</strong>, concerning your access to and use of the <strong>B2B</strong> mobile application and/or website (collectively, the "Service").
  </p>

  <h2 style="color: #7163BB;">1. Acceptance of Terms</h2>
  <p style="font-size: 14px;">
    By accessing or using the Service, you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must not access or use the Service.
  </p>

  <h2 style="color: #7163BB;">2. Eligibility</h2>
  <p style="font-size: 14px;">
    You must be at least 18 years old (or the legal age of majority in your jurisdiction) to use our Service. By using the Service, you represent and warrant that you meet these requirements.
  </p>

  <h2 style="color: #7163BB;">3. Account Registration</h2>
  <p style="font-size: 14px;">
    You may be required to create an account to access certain features. You agree to provide true, current, and complete information and to update it as needed. You are solely responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account.
  </p>

  <h2 style="color: #7163BB;">4. Products and Orders</h2>
  <p style="font-size: 14px;">
    All products and services listed on the Service are subject to availability. Prices and descriptions are subject to change at any time without notice. We reserve the right to limit quantities, reject orders, and correct errors or inaccuracies in product listings.
  </p>

  <h2 style="color: #7163BB;">5. Payment Terms</h2>
  <p style="font-size: 14px;">
    All payments must be made using approved payment methods. You authorize us to charge your payment method for any purchases. Prices displayed do not always include shipping or taxes unless explicitly stated.
  </p>

  <h2 style="color: #7163BB;">6. Shipping, Returns, and Refunds</h2>
  <p style="font-size: 14px;">
    Our shipping and return policies are available on the Service. Items may be subject to availability and delivery delays. Refunds are issued based on our return policy. We are not responsible for delays or losses due to third-party carriers.
  </p>

  <h2 style="color: #7163BB;">7. User Conduct</h2>
  <p style="font-size: 14px;">
    You agree not to:
  </p>
  <ul style="font-size: 14px;">
    <li>Use the Service for any unlawful purpose</li>
    <li>Post or transmit harmful, obscene, abusive, or misleading content</li>
    <li>Interfere with the security or operation of the Service</li>
    <li>Engage in data mining, scraping, or automated data collection</li>
    <li>Impersonate another user or misrepresent your affiliation</li>
  </ul>

  <h2 style="color: #7163BB;">8. Intellectual Property</h2>
  <p style="font-size: 14px;">
    All content on the Service—including text, images, logos, software, and code—is owned or licensed by us and protected by intellectual property laws. You may not reproduce, distribute, or use any content without express written permission.
  </p>

  <h2 style="color: #7163BB;">9. Third-Party Services</h2>
  <p style="font-size: 14px;">
    The Service may contain links to third-party websites or services. We are not responsible for the content, policies, or practices of those third parties. Your use of third-party services is at your own risk.
  </p>

  <h2 style="color: #7163BB;">10. Termination</h2>
  <p style="font-size: 14px;">
    We reserve the right to suspend or terminate your account or access to the Service at any time, without notice or liability, for any reason, including violation of these Terms.
  </p>

  <h2 style="color: #7163BB;">11. Disclaimer of Warranties</h2>
  <p style="font-size: 14px;">
    The Service is provided “as is” and “as available.” We disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not guarantee uninterrupted, secure, or error-free access to the Service.
  </p>

  <h2 style="color: #7163BB;">12. Limitation of Liability</h2>
  <p style="font-size: 14px;">
    To the fullest extent permitted by law, we are not liable for any indirect, incidental, special, or consequential damages resulting from your use of the Service. Our total liability to you for all claims arising out of or relating to the Service shall not exceed the amount you paid us in the past 12 months.
  </p>

  <h2 style="color: #7163BB;">13. Indemnification</h2>
  <p style="font-size: 14px;">
    You agree to indemnify, defend, and hold us harmless from any claims, liabilities, damages, losses, and expenses (including legal fees) arising out of or in any way connected to your use of the Service or breach of these Terms.
  </p>

  <h2 style="color: #7163BB;">14. Governing Law</h2>
  <p style="font-size: 14px;">
    These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to conflict of law principles. Any legal action must be brought in the courts of [Jurisdiction], and you consent to their exclusive jurisdiction.
  </p>

  <h2 style="color: #7163BB;">15. Changes to Terms</h2>
  <p style="font-size: 14px;">
    We may update these Terms at any time. Changes will be effective upon posting on the Service. Your continued use of the Service constitutes your acceptance of the revised Terms.
  </p>

  <h2 style="color: #7163BB;">16. Contact Information</h2>
  <p style="font-size: 14px;">
    If you have any questions about these Terms, please contact us at:<br>
    <strong>Email:</strong> <a href="mailto:support@yourapp.com">support@yourapp.com</a><br>
    <strong>Address:</strong> [Insert Company Address]
  </p>

</body>`;

export default Accounts;
