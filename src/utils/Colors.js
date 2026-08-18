//** */ Base Theme Palette (Single Source of Truth)
export const Palette = {
  primary: '#452CE8',
  primaryDark: '#3520BD',
  background: '#FFFFFF',
  textBold: '#323135',
  textRegular: '#68656E',
  textMuted: '#999999',
  border: '#CCCCCC',
  borderLight: '#EEEEEE',
  error: '#FF3B30',
  star: '#FFD700',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
};
//** ************************** SplashScreen ******************************
export const SplashScreenColors = {
  backgroundColor: Palette.primary,
};

//** ************************** OnboardingScreen ******************************
export const OnboardingScreenColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
};

//** ************************** LoginOptions ******************************
export const LoginOptionsColors = {
  backgroundColor: Palette.background,
  buttonBorderColor: Palette.primary,
  buttonBackgroundColor: Palette.primary,
  loginButtonTextColor: Palette.black,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
  LineColor: Palette.textRegular,
  signupTextColor: Palette.primary,
};

//** ************************** Login ******************************
export const LoginColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
  borderColor: Palette.border,
  placeholderTextColor: Palette.textRegular,
  forgotPasswordTextColor: Palette.textRegular,
};

//** ************************** Signup ******************************
export const SignupColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  borderColor: Palette.border,
  forgotPasswordTextColor: Palette.textRegular,
  checkboxBorderColor: '#888',
};

//** ************************** Login&SignupModal ******************************
export const AuthModalColors = {
  backgroundColor: Palette.background,
  modalContainerBackgroundColor: Palette.overlay,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  modalViewShadowColor: Palette.black,
};

//** ************************** Terms&ConditionsModal ******************************
export const TermsAndConditionsModalColors = {
  backgroundColor: Palette.background,
  modalContainerBackgroundColor: Palette.overlay,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  modalViewShadowColor: Palette.black,
};

//** ************************** ForgetPassword ******************************
export const ForgetPasswordColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
  borderColor: Palette.border,
  placeholderTextColor: Palette.textRegular,
};

//** ************************** OTPVerify ******************************
export const OTPVerifyColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
  underlineStyleBaseBorderColor: Palette.textMuted,
  underlineStyleBaseColor: '#333333',
  underlineStyleHighLightedBorderColor: '#333333',
};

//** ************************** CreateNewPassword ******************************
export const CreateNewPasswordColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  borderColor: Palette.border,
};

//** ************************** CreateNewPasswordModal ******************************
export const CreateNewPasswordModalColors = {
  backgroundColor: Palette.background,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor: Palette.white,
  BoldTextColor: Palette.textBold,
  modalContainerBackgroundColor: Palette.overlay,
  modalViewShadowColor: Palette.black,
};

//** ************************** LocationAccess ******************************
export const LocationAccessColors = {
  backgroundColor: Palette.background,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
  buttonBackgroundColor: Palette.primary,
  buttonTextColor1: Palette.white,
  buttonTextColor2: Palette.primary,
};

//** ************************** LocationSearch ******************************
export const LocationSearchColors = {
  backgroundColor: Palette.background,
  BoldTextColor: Palette.textBold,
  borderColor: Palette.border,
  buttonBorderBottomColor: Palette.border,
  buttonTextColor: Palette.black,
  borderBottomColor: '#ddd',
};

//** ************************** HomeScreen ******************************
export const HomeScreenColors = {
  backgroundColor: Palette.background,
  LocationHeadingColor: Palette.textRegular,
  LocationColor: '#333',
  searchBackgroundColor: Palette.white,
  InputBorderColor: Palette.borderLight,
  sectionTitleColor: Palette.textBold,
  viewAllColor: Palette.textRegular,
  catIconBackgroundColor: '#DAE2FF',
  catTextColor: '#555',
  productCardBackgroundColor: Palette.white,
  productCardShadowColor: Palette.black,
  searchWrapperShadowColor: Palette.black,
  wishlistBtnBackgroundColor: Palette.white,
  productNameColor: '#333',
  currentPriceColor: Palette.primary,
  oldPriceColor: Palette.textMuted,
  ratingTextColor: '#666',
};

//** ************************** Notification ******************************
export const NotificationColors = {
  backgroundColor: Palette.background,
  BoldTextColor: Palette.textBold,
  RegularTextColor: Palette.textRegular,
  placeholderTextColor: '#C7C7CD',
  deleteBoxBackgroundColor: Palette.error,
  separatorBackgroundColor: '#F0F0F0',
  iconBoxBorderColor: '#E0E0E0',
};

//** ************************** SearchScreen ******************************
export const SearchScreenColors = {
  backgroundColor: Palette.background,
  searchBackgroundColor: Palette.white,
  popularSearchesTextColor: Palette.black,
  clearAllTextColor: Palette.textRegular,
  inputBorderColor: Palette.primary,
  historyTextColor: '#555',
  historyItemBorderColor: Palette.textMuted,
  noResultTitleColor: Palette.textBold,
  searchWrapperShadowColor: Palette.black,
};

//** ************************** SearchResultsScreen ******************************
export const SearchResultsColors = {
  backgroundColor: Palette.background,
  headerTitleColor: Palette.textBold,
  countTextColor: Palette.textRegular,
  imageContainerBackgroundColor: '#F5F5F5',
  wishlistBtnBackgroundColor: Palette.white,
  currentPriceColor: Palette.primary,
  oldPriceColor: Palette.textMuted,
  ratingTextColor: '#666',
  productNameColor: Palette.textBold,
  productCardShadowColor: Palette.black,
};

//** ************************** ProductDetailsScreen ******************************
export const ProductDetailsColors = {
  backgroundColor: Palette.background,
  wishlistBtnBackgroundColor: Palette.white,
  thumbnailBorderColor: Palette.borderLight,
  productTitle: Palette.textBold,
  price: Palette.textBold,
  ratingText: Palette.textRegular,
  description: Palette.textRegular,
  readMore: Palette.primary,
  sizeBox: Palette.borderLight,
  selectedSizeBoxBackgroundColor: Palette.primary,
  selectedSizeBoxBorderColor: Palette.primary,
  selectedSizeText: Palette.white,
  selectedColorCircle: Palette.borderLight,
  accordionHeader: Palette.borderLight,
  overallRatingRow: Palette.borderLight,
  overallText: Palette.textRegular,
  totalRatings: Palette.textRegular,
  reviewerName: Palette.textRegular,
  reviewTitle: Palette.textBold,
  reviewText: Palette.textRegular,
  reviewDate: Palette.textRegular,
  viewAllReviews: Palette.borderLight,
  cartBtn: Palette.primary,
  cartBtnText: Palette.white,
};

//** ************************** AllReviewsScreen ******************************
export const AllReviewsColors = {
  backgroundColor: Palette.background,
  headerBorderBottomColor: '#F5F5F5',
  totalReviewsText: Palette.textRegular,
  barBg: Palette.borderLight,
  barFill: Palette.star,
  barNum: Palette.textRegular,
  chipBorderColor: Palette.borderLight,
  activeChipBackgroundColor: Palette.primary,
  activeChipBorderColor: Palette.primary,
  chipTextColor: Palette.textRegular,
  activeChipTextColor: Palette.white,
  reviewCardBorderBottomColor: '#F5F5F5',
  reviewDate: Palette.textMuted,
  reviewComment: Palette.textRegular,
};

//** ************************** WishlistScreen ******************************
export const WishlistColors = {
  backgroundColor: Palette.background,
  countTextColor: Palette.textRegular,
  productCardBackgroundColor: Palette.white,
  wishlistBtnBackgroundColor: Palette.white,
  productNameColor: '#333',
  currentPriceColor: Palette.primary,
  oldPriceColor: Palette.textMuted,
  ratingTextColor: '#666',
  iconCircleBackgroundColor: '#F0EFFF',
  emptyTitleColor: Palette.textBold,
  emptySubtitleColor: Palette.textRegular,
  exploreBtnBackgroundColor: Palette.primary,
  exploreBtnTextColor: Palette.white,
  productCardShadowColor: Palette.black,
  headerTitleColor: Palette.textBold,
};

//** ************************** CartScreen ******************************
export const CartColors = {
  backgroundColor: Palette.background,
  categoryColor: Palette.textMuted,
  priceColor: Palette.primary,
  quantityButtonColor: Palette.borderLight,
  totalPriceColor: Palette.primary,
  checkoutButtonColor: Palette.primary,
  checkoutButtonTextColor: Palette.white,
  modalOverlayColor: Palette.overlay,
  modalContentBackgroundColor: Palette.white,
  confirmBtnTextColor: Palette.white,
  emptyTitleColor: Palette.textBold,
  totalBorderColor: Palette.borderLight,
};
