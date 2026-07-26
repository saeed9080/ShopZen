import { Platform, StatusBar, StyleSheet } from 'react-native';
import {
  AllReviewsColors,
  CreateNewPasswordColors,
  CreateNewPasswordModalColors,
  ForgetPasswordColors,
  HomeScreenColors,
  LocationAccessColors,
  LocationSearchColors,
  LoginColors,
  LoginModalColors,
  LoginOptionsColors,
  NotificationColors,
  OnboardingScreenColors,
  OTPVerifyColors,
  ProductDetailsColors,
  SearchResultsColors,
  SearchScreenColors,
  SignupColors,
  SignupModalColors,
  SplashScreenColors,
  TermsAndConditionsModalColors,
  WishlistColors,
} from './Colors';

//** ************************** SplashScreen ******************************
export const SplashScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: SplashScreenColors.backgroundColor,
  },
});

//** ************************** OnboardingScreen ******************************
export const OnboardingScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: OnboardingScreenColors.backgroundColor,
    padding: 50,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  imageContainer: {
    marginBottom: 20,
  },
  textContainer: {
    marginBottom: 50,
    alignItems: 'center',
  },
  boldText: {
    marginBottom: 10,
    textAlign: 'center',
    color: OnboardingScreenColors.BoldTextColor,
    fontFamily: 'Poppins-Bold',
  },
  regularText: {
    textAlign: 'center',
    color: OnboardingScreenColors.RegularTextColor,
    fontFamily: 'Poppins-Medium',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: OnboardingScreenColors.buttonBackgroundColor,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: OnboardingScreenColors.buttonTextColor,
    fontFamily: 'Poppins-medium',
  },
});

//** ************************** LoginOptions ******************************
export const LoginOptionsStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: LoginOptionsColors.backgroundColor,
    padding: 50,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  topArea: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    marginBottom: 50,
    alignItems: 'center',
  },
  boldText: {
    marginBottom: 10,
    textAlign: 'center',
    color: LoginOptionsColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  loginButtonContainer: {
    width: '100%',
    borderColor: LoginOptionsColors.buttonBorderColor,
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: LoginOptionsColors.buttonBackgroundColor,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: LoginOptionsColors.loginButtonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  buttonText: {
    color: LoginOptionsColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 50,
  },
  line: {
    width: '43%',
    height: 1,
    backgroundColor: LoginOptionsColors.LineColor,
  },
  orText: {
    textAlign: 'center',
    color: LoginOptionsColors.RegularTextColor,
    fontFamily: 'Poppins-Medium',
    marginHorizontal: 10,
  },
  accountTextContainer: {
    flex: 0.2,
    alignItems: 'flex-end',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  accountText: {
    textAlign: 'center',
    color: LoginOptionsColors.RegularTextColor,
    fontFamily: 'Poppins-Regular',
  },
  signupTextContainer: {
    alignItems: 'center',
    marginLeft: 5,
  },
  signupText: {
    textAlign: 'center',
    color: LoginOptionsColors.signupTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
});

//** ************************** Login ******************************
export const LoginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LoginColors.backgroundColor,
    paddingTop: 50,
    paddingHorizontal: 30,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginBottom: 40,
  },
  boldText: {
    marginBottom: 10,
    color: LoginColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  inputContainer: {
    marginBottom: 20,
  },
  labelText: {
    marginBottom: 5,
    color: LoginColors.BoldTextColor,
    fontFamily: 'Poppins-Medium',
  },
  input: {
    flex: 1,
  },
  emailWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: LoginColors.borderColor,
    borderRadius: 8,
    backgroundColor: LoginColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: LoginColors.borderColor,
    borderRadius: 8,
    backgroundColor: LoginColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 10,
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: LoginColors.forgotPasswordTextColor,
    fontFamily: 'Poppins-Regular',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: LoginColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: LoginColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
});

//** ************************** LoginModal ******************************
export const LoginModalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: LoginModalColors.modalContainerBackgroundColor,
  },
  modalView: {
    width: '100%',
    backgroundColor: LoginModalColors.backgroundColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: LoginModalColors.modalViewShadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textContainer: {
    marginBottom: 20,
  },
  boldText: {
    marginBottom: 10,
    color: LoginModalColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: LoginModalColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: LoginModalColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
});

//** ************************** Signup ******************************
export const SignupStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SignupColors.backgroundColor,
    paddingTop: 50,
    paddingHorizontal: 30,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginBottom: 40,
  },
  boldText: {
    marginBottom: 10,
    color: SignupColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  inputContainer: {
    marginBottom: 20,
  },
  labelText: {
    marginBottom: 5,
    color: SignupColors.BoldTextColor,
    fontFamily: 'Poppins-Medium',
  },
  input: {
    flex: 1,
  },
  emailWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SignupColors.borderColor,
    borderRadius: 8,
    backgroundColor: SignupColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SignupColors.borderColor,
    borderRadius: 8,
    backgroundColor: SignupColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 10,
  },
  confirmPasswordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SignupColors.borderColor,
    borderRadius: 8,
    backgroundColor: SignupColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 10,
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: SignupColors.forgotPasswordTextColor,
    fontFamily: 'Poppins-Regular',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: SignupColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: SignupColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderColor: SignupColors.checkboxBorderColor,
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsAndConditionsText: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
});

//** ************************** SignupModal ******************************
export const SignupModalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: SignupModalColors.modalContainerBackgroundColor,
  },
  modalView: {
    width: '100%',
    backgroundColor: SignupModalColors.backgroundColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: SignupModalColors.modalViewShadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textContainer: {
    marginBottom: 20,
  },
  boldText: {
    marginBottom: 10,
    color: SignupModalColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: SignupModalColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: SignupModalColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
});

//** ************************** Terms&ConditionsModal ******************************
export const TermsAndConditionsModalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor:
      TermsAndConditionsModalColors.modalContainerBackgroundColor,
  },
  modalView: {
    width: '100%',
    height: '50%',
    backgroundColor: TermsAndConditionsModalColors.backgroundColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 35,
    shadowColor: TermsAndConditionsModalColors.modalViewShadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textContainer: {
    marginBottom: 10,
  },
  boldText: {
    marginBottom: 10,
    color: TermsAndConditionsModalColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: TermsAndConditionsModalColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: TermsAndConditionsModalColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  text: {
    marginBottom: 10,
    fontFamily: 'Poppins-Regular',
  },
});

//** ************************** ForgetPassword ******************************
export const ForgetPasswordStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ForgetPasswordColors.backgroundColor,
    paddingTop: 50,
    paddingHorizontal: 30,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginBottom: 40,
  },
  boldText: {
    marginBottom: 10,
    color: ForgetPasswordColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  regularText: {
    color: OnboardingScreenColors.RegularTextColor,
    fontFamily: 'Poppins-Regular',
  },
  inputContainer: {
    marginBottom: 20,
  },
  labelText: {
    marginBottom: 5,
    color: ForgetPasswordColors.BoldTextColor,
    fontFamily: 'Poppins-Medium',
  },
  input: {
    flex: 1,
  },
  emailWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: ForgetPasswordColors.borderColor,
    borderRadius: 8,
    backgroundColor: ForgetPasswordColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: ForgetPasswordColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: ForgetPasswordColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
});
//** ************************** OTPVerify ******************************
export const OTPVerifyStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: OTPVerifyColors.backgroundColor,
    paddingTop: 50,
    paddingHorizontal: 30,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginBottom: 20,
  },
  boldText: {
    marginBottom: 10,
    color: OTPVerifyColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  regularText: {
    color: OTPVerifyColors.RegularTextColor,
    fontFamily: 'Poppins-Regular',
  },
  OTPContainer: {
    alignItems: 'center',
  },
  underlineStyleBase: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderBottomWidth: 1,
    borderRadius: 5,
    borderColor: OTPVerifyColors.underlineStyleBaseBorderColor,
    color: OTPVerifyColors.underlineStyleBaseColor,
  },
  underlineStyleHighLighted: {
    borderColor: OTPVerifyColors.underlineStyleHighLightedBorderColor,
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: OTPVerifyColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: OTPVerifyColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  resendTextContainer: {
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  resendText: {
    color: OTPVerifyColors.RegularTextColor,
    fontFamily: 'Poppins-Medium',
  },
  resendButtonText: {
    textDecorationStyle: 'solid',
    textDecorationLine: 'underline',
    textDecorationColor: 'red',
    color: OTPVerifyColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
});

//** ************************** Create New Password ******************************
export const CreateNewPasswordStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CreateNewPasswordColors.backgroundColor,
    paddingTop: 50,
    paddingHorizontal: 30,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginBottom: 40,
  },
  boldText: {
    marginBottom: 10,
    color: CreateNewPasswordColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  inputContainer: {
    marginBottom: 20,
  },
  labelText: {
    marginBottom: 5,
    color: CreateNewPasswordColors.BoldTextColor,
    fontFamily: 'Poppins-Medium',
  },
  input: {
    flex: 1,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: CreateNewPasswordColors.borderColor,
    borderRadius: 8,
    backgroundColor: CreateNewPasswordColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  errorText: {
    color: 'red',
    marginTop: 5,
    fontFamily: 'Poppins-Regular',
    textAlign: 'right',
  },
  warningText: {
    color: 'orange',
    marginTop: 5,
    fontFamily: 'Poppins-Regular',
    textAlign: 'right',
  },
  infoText: {
    color: 'green',
    marginTop: 5,
    fontFamily: 'Poppins-Regular',
    textAlign: 'right',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: CreateNewPasswordColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: CreateNewPasswordColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
});

//** ************************** Create New Password Modal ******************************
export const CreateNewPasswordModalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: CreateNewPasswordModalColors.modalContainerBackgroundColor,
  },
  modalView: {
    width: '100%',
    backgroundColor: CreateNewPasswordModalColors.backgroundColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: CreateNewPasswordModalColors.modalViewShadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textContainer: {
    marginBottom: 20,
  },
  boldText: {
    marginBottom: 10,
    color: CreateNewPasswordModalColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: CreateNewPasswordModalColors.buttonBackgroundColor,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: CreateNewPasswordModalColors.buttonTextColor,
    fontFamily: 'Poppins-Medium',
    marginLeft: 10,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
});

//** ************************** LocationAccess ******************************
export const LocationAccessStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: LocationAccessColors.backgroundColor,
    padding: 50,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginBottom: 50,
    alignItems: 'center',
  },
  boldText: {
    marginBottom: 10,
    textAlign: 'center',
    color: LocationAccessColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  regularText: {
    color: LocationAccessColors.RegularTextColor,
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    marginLeft: 10,
  },
  locationContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
});
//** ************************** LocationSearch ******************************
export const LocationSearchStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LocationSearchColors.backgroundColor,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  textContainer: {
    marginVertical: 30,
    alignItems: 'center',
  },
  boldText: {
    textAlign: 'center',
    color: LocationSearchColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  inputContainer: {
    marginBottom: 20,
    marginHorizontal: 30,
  },
  input: {
    flex: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: LocationSearchColors.borderColor,
    borderRadius: 8,
    backgroundColor: LocationSearchColors.backgroundColor,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  buttonContainer: {
    marginHorizontal: 30,
    borderBottomColor: LocationSearchColors.buttonBorderBottomColor,
    borderBottomWidth: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
  },
  buttonText: {
    marginLeft: 5,
    color: LocationSearchColors.buttonTextColor,
    fontFamily: 'Poppins-Regular',
  },
  locationContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  searchResultsContainer: {
    marginTop: 20,
    marginHorizontal: 30,
  },
  searchResultText: {
    color: LocationSearchColors.BoldTextColor,
    fontFamily: 'Poppins-SemiBold',
  },
  searchResult: {
    borderBottomColor: LocationSearchColors.borderBottomColor,
    fontFamily: 'Poppins-Regular',
    paddingVertical: 10,
    borderBottomWidth: 1,
    marginHorizontal: 30,
  },
  resultText: {
    color: LocationSearchColors.buttonTextColor,
    fontFamily: 'Poppins-Regular',
  },
});

//** ************************** HomeScreen ******************************
export const HomeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: HomeScreenColors.backgroundColor,
    paddingHorizontal: 15,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  LNContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  locationContainer: {
    width: '80%',
  },
  locationHeading: {
    color: HomeScreenColors.LocationHeadingColor,
    fontFamily: 'Poppins-Regular',
  },
  locationText: {
    color: HomeScreenColors.LocationColor,
    fontFamily: 'Poppins-SemiBold',
  },
  notification: {
    width: '20%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    marginLeft: 10,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: HomeScreenColors.InputBorderColor,
    borderRadius: 12,
    backgroundColor: HomeScreenColors.searchBackgroundColor,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
    elevation: 3,
    shadowColor: HomeScreenColors.searchWrapperShadowColor,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: HomeScreenColors.sectionTitleColor,
  },
  viewAll: {
    color: HomeScreenColors.viewAllColor,
  },
  catItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  catIconBox: {
    backgroundColor: HomeScreenColors.catIconBackgroundColor,
    padding: 15,
    borderRadius: 10,
    marginBottom: 5,
  },
  catText: {
    color: HomeScreenColors.catTextColor,
  },
  bannerContainer: {
    width: '100%',
    height: 160,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
  },
  bannerImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
    borderRadius: 15,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  productCard: {
    width: '48%',
    backgroundColor: HomeScreenColors.productCardBackgroundColor,
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    // Shadow for iOS & Android
    elevation: 3,
    shadowColor: HomeScreenColors.productCardShadowColor,
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  productImg: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },
  wishlistBtn: {
    position: 'absolute',
    right: 15,
    top: 15,
    zIndex: 1,
    backgroundColor: HomeScreenColors.wishlistBtnBackgroundColor,
    borderRadius: 20,
    padding: 4,
  },
  productName: {
    fontWeight: '500',
    color: HomeScreenColors.productNameColor,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  currentPrice: {
    fontWeight: 'bold',
    color: HomeScreenColors.currentPriceColor,
    marginRight: 8,
  },
  oldPrice: {
    color: HomeScreenColors.oldPriceColor,
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: HomeScreenColors.ratingTextColor,
    marginLeft: 4,
  },
});

//** ************************** Notification ******************************

export const NotificationStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NotificationColors.backgroundColor,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 15 : 15,
    paddingBottom: 10,
  },
  headerTitle: {
    fontFamily: 'Poppins-Bold',
    color: NotificationColors.BoldTextColor,
  },
  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 15 : 15,
  },
  bellCircle: {
    marginBottom: 20,
  },
  emptyTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    color: NotificationColors.BoldTextColor,
    marginBottom: 10,
  },
  emptyDesc: {
    textAlign: 'center',
    color: NotificationColors.RegularTextColor,
  },
  // List Styles
  sectionHeader: {
    fontWeight: 'bold',
    color: NotificationColors.BoldTextColor,
    marginTop: 20,
    marginBottom: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: NotificationColors.iconBoxBorderColor,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  itemTitle: {
    fontWeight: '600',
    color: NotificationColors.BoldTextColor,
  },
  itemDesc: {
    color: NotificationColors.RegularTextColor,
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: NotificationColors.separatorBackgroundColor,
    marginLeft: 65,
  },
  deleteBox: {
    backgroundColor: NotificationColors.deleteBoxBackgroundColor, // Red color for delete
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
  },
});

//** ************************** SearchScreen ******************************
export const SearchScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SearchScreenColors.backgroundColor,
    paddingHorizontal: 15,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  backButton: {
    marginBottom: 20,
  },
  input: {
    flex: 1,
    marginLeft: 10,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SearchScreenColors.inputBorderColor,
    borderRadius: 12,
    backgroundColor: SearchScreenColors.searchBackgroundColor,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 30,
    elevation: 3,
    shadowColor: SearchScreenColors.searchWrapperShadowColor,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 12,
  },
  popularSearches: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  popularSearchesText: {
    fontWeight: 'bold',
    color: SearchScreenColors.popularSearchesTextColor,
  },
  clearAllText: {
    color: SearchScreenColors.clearAllTextColor,
    fontFamily: 'Poppins-Regular',
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: SearchScreenColors.historyItemBorderColor,
  },
  historyItemText: {
    color: SearchScreenColors.historyTextColor,
  },
  noResultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultImage: {
    width: 250,
    height: 250,
    marginBottom: 20,
  },
  noResultTitle: {
    fontWeight: 'bold',
    color: SearchScreenColors.noResultTitleColor,
    fontFamily: 'Poppins-Bold',
  },
});

//** ************************** SearchResultsScreen ******************************
export const SearchResultsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SearchResultsColors.backgroundColor,
    paddingHorizontal: 15,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headerTitle: {
    fontWeight: '700',
    color: SearchResultsColors.headerTitleColor,
  },
  countContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  countText: {
    color: SearchResultsColors.countTextColor,
    fontFamily: 'Poppins-Regular',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  card: {
    width: '48%',
    marginBottom: 20,
  },
  imageContainer: {
    backgroundColor: SearchResultsColors.imageContainerBackgroundColor,
    borderRadius: 15,
    overflow: 'hidden',
    height: 180,
  },
  productImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: SearchResultsColors.wishlistBtnBackgroundColor,
    padding: 6,
    borderRadius: 20,
    elevation: 2,
    shadowColor: SearchResultsColors.productCardShadowColor,
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  productName: {
    fontWeight: '500',
    color: WishlistColors.productNameColor,
    marginTop: 8,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  currentPrice: {
    fontWeight: '700',
    color: SearchResultsColors.currentPriceColor, // Purple color as per UI
    marginRight: 8,
  },
  oldPrice: {
    color: SearchResultsColors.oldPriceColor,
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    color: SearchResultsColors.ratingTextColor,
    marginLeft: 4,
  },
  alignHeaderTitle: {
    width: 28,
    height: 28,
  },
  contentContainerStyle: {
    paddingBottom: 20,
  },
});

//** ************************** ProductDetailsScreen ******************************
export const ProductDetailsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ProductDetailsColors.backgroundColor,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  headerTitle: { fontWeight: '700' },
  emptyView: { width: 28 }, // To balance the header when back button is present
  productImageContainer: { position: 'relative' },
  mainImage: { width: '100%', height: 350 },
  wishlistBtn: {
    position: 'absolute',
    right: 30,
    top: 10,
    zIndex: 1,
    borderRadius: 20,
    padding: 4,
    backgroundColor: ProductDetailsColors.wishlistBtnBackgroundColor,
  },
  thumbnailRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: ProductDetailsColors.thumbnailBorderColor,
  },
  contentPadding: { padding: 20 },
  productTitle: {
    fontWeight: '600',
    color: ProductDetailsColors.productTitle,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  price: { fontWeight: '700', color: ProductDetailsColors.price },
  ratingBadge: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { color: ProductDetailsColors.ratingText },
  sectionTitle: {
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    color: ProductDetailsColors.description,
    lineHeight: 20,
  },
  readMore: { color: ProductDetailsColors.readMore },
  readMoreBtn: { marginTop: 4 },
  sizeRow: { flexDirection: 'row' },
  sizeBox: {
    padding: 10,
    borderWidth: 1,
    borderColor: ProductDetailsColors.sizeBox,
    borderRadius: 8,
    marginRight: 10,
    width: 45,
    alignItems: 'center',
  },
  selectedSizeBox: {
    backgroundColor: ProductDetailsColors.selectedSizeBoxBackgroundColor,
    borderColor: ProductDetailsColors.selectedSizeBoxBorderColor,
  },
  sizeText: { fontWeight: '600' },
  selectedSizeText: { color: ProductDetailsColors.selectedSizeText },
  colorRow: { flexDirection: 'row' },
  colorCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 15,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  selectedColorCircle: {
    borderColor: ProductDetailsColors.selectedColorCircle,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: ProductDetailsColors.accordionHeader,
    marginTop: 20,
    paddingBottom: 5,
  },
  reviewContent: {},
  overallRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: ProductDetailsColors.overallRatingRow,
    paddingBottom: 15,
  },
  bigRating: { fontWeight: 'bold', marginRight: 15 },
  overallText: { color: ProductDetailsColors.overallText },
  totalRatings: { color: ProductDetailsColors.totalRatings },
  reviewCard: {},
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  reviewerName: { color: ProductDetailsColors.reviewerName },
  reviewTitle: {
    fontWeight: '600',
    color: ProductDetailsColors.reviewTitle,
  },
  reviewText: {
    color: ProductDetailsColors.reviewText,
    marginVertical: 5,
  },
  reviewThumbnailRow: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  reviewDate: { color: ProductDetailsColors.reviewDate },
  viewAllReviews: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: ProductDetailsColors.viewAllReviews,
    marginVertical: 10,
    paddingBottom: 5,
  },
  viewAllReviewsText: {
    marginTop: 20,
    marginBottom: 10,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    marginBottom: 20,
  },
  cartBtn: {
    backgroundColor: ProductDetailsColors.cartBtn,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  cartBtnText: {
    color: ProductDetailsColors.cartBtnText,
    fontWeight: '700',
  },
});

//** ************************** AllReviewsScreen ******************************
export const AllReviewsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AllReviewsColors.backgroundColor,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: AllReviewsColors.headerBorderBottomColor,
  },
  headerTitle: { fontWeight: '700' },
  summaryBox: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bigRatingText: { fontWeight: 'bold' },
  totalReviewsText: { color: AllReviewsColors.totalReviewsText },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  barBg: {
    height: 6,
    width: 100,
    backgroundColor: AllReviewsColors.barBg,
    borderRadius: 3,
    marginLeft: 5,
  },
  barFill: {
    height: 6,
    backgroundColor: AllReviewsColors.barFill,
    borderRadius: 3,
  },
  barNum: { width: 10 },
  // Chips
  chip: {
    paddingHorizontal: 20,
    height: 35,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AllReviewsColors.chipBorderColor,
    justifyContent: 'center',
    marginRight: 10,
  },
  activeChip: {
    backgroundColor: AllReviewsColors.activeChipBackgroundColor,
    borderColor: AllReviewsColors.activeChipBorderColor,
  },
  chipText: { color: AllReviewsColors.chipTextColor },
  activeChipText: { color: AllReviewsColors.activeChipTextColor },
  // Review Card
  reviewCard: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: AllReviewsColors.reviewCardBorderBottomColor,
  },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  starRow: { flexDirection: 'row', alignItems: 'center' },
  reviewerName: { fontWeight: '600', marginLeft: 5 },
  reviewDate: { color: AllReviewsColors.reviewDate },
  reviewTitleText: { fontWeight: '700', marginTop: 10 },
  reviewComment: {
    color: AllReviewsColors.reviewComment,
    marginTop: 5,
    lineHeight: 20,
  },
  imageRow: { flexDirection: 'row', marginTop: 10 },
  reviewImg: { width: 60, height: 60, borderRadius: 10, marginRight: 10 },
});

//** ************************** WishlistScreen ******************************
export const WishlistStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WishlistColors.backgroundColor,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headerTitle: {
    fontWeight: '700',
    color: WishlistColors.headerTitleColor,
  },
  notification: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  countContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  countText: {
    color: WishlistColors.countTextColor,
    fontFamily: 'Poppins-Regular',
  },
  columnWrapperStyle: {
    justifyContent: 'space-between',
  },
  contentContainerStyle: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  productCard: {
    width: '48%',
    backgroundColor: WishlistColors.productCardBackgroundColor,
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    // Shadow for iOS & Android
    elevation: 3,
    shadowColor: WishlistColors.productCardShadowColor,
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  productImg: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },
  wishlistBtn: {
    position: 'absolute',
    right: 15,
    top: 15,
    zIndex: 1,
    backgroundColor: WishlistColors.wishlistBtnBackgroundColor,
    borderRadius: 20,
    padding: 4,
  },
  productName: {
    fontWeight: '500',
    color: WishlistColors.productNameColor,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  currentPrice: {
    fontWeight: 'bold',
    color: WishlistColors.currentPriceColor,
    marginRight: 8,
  },
  oldPrice: {
    color: WishlistColors.oldPriceColor,
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: WishlistColors.ratingTextColor,
    marginLeft: 4,
  },
  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: WishlistColors.iconCircleBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: { fontWeight: '700', color: WishlistColors.emptyTitleColor },
  emptySubtitle: {
    color: WishlistColors.emptySubtitleColor,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  exploreBtn: {
    backgroundColor: WishlistColors.exploreBtnBackgroundColor,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginTop: 30,
  },
  exploreText: { color: WishlistColors.exploreBtnTextColor, fontWeight: '700' },
});

//** ************************** CartScreen ******************************
export const CartStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0,
  },
  header: { padding: 20, borderBottomWidth: 1, borderColor: '#F1F1F1' },
  headerTitle: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
    position: 'relative',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: { width: 80, height: 80, borderRadius: 12 },
  details: { flex: 1, marginLeft: 15 },
  name: { fontSize: 16, fontWeight: '600' },
  category: { fontSize: 12, color: '#999', marginVertical: 2 },
  price: { fontSize: 18, fontWeight: '700', color: '#452CE8' },
  quantityRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: { backgroundColor: '#EEE', padding: 5, borderRadius: 5 },
  qtyText: { marginHorizontal: 15, fontWeight: 'bold' },
  deleteIconBtn: { position: 'absolute', top: 12, right: 12, padding: 5 },

  // Footer
  footer: { padding: 20, borderTopWidth: 1, borderColor: '#F1F1F1' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  totalLabel: { fontSize: 16, color: '#666' },
  totalPrice: { fontSize: 20, fontWeight: '800' },
  checkoutBtn: {
    backgroundColor: '#452CE8',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutText: { color: '#FFF', fontWeight: '700', fontSize: 16 },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    width: '85%',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
  modalSubTitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelBtn: { flex: 1, padding: 15, alignItems: 'center' },
  confirmBtn: {
    flex: 1,
    backgroundColor: '#FF4D4D',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelBtnText: { fontWeight: '600', color: '#666' },
  confirmBtnText: { color: '#FFF', fontWeight: '700' },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    paddingHorizontal: 80,
  },
  emptyImage: { width: 200, height: 200, marginBottom: 20 },
  emptyTitle: { fontSize: 22, fontWeight: '700', color: '#323135' },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
    fontSize: 16,
  },
});
