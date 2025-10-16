import { type GlobalThemeOverrides } from 'naive-ui'

const globalVariables: GlobalThemeOverrides = {
  common: {
    // fontSize: '12px',
    fontSizeMini: '11px',
    fontSizeSmall: '12px',
    // fontSizeMedium: '12px',
    fontSizeLarge: '16px',
    heightSmall: '28px',
    heightTiny: '24px',
    borderRadius: '4px' /* Radii remain the same */,
    borderRadiusSmall: '4px',
    tableHeaderColor: 'transparent',
    fontWeightStrong: '500',
    heightMedium: '32px',
    // textColorDisabled: 'rgb(31, 34, 37)'
  },
  Scrollbar: {
    height: '8px',
    width: '8px'
  },
  Tooltip: {
    color: '#18a058',
  },
  // Select: {
  //   // 加高下拉框高度
  //   peers: {
  //     InternalSelectMenu: {
  //       height: '400px'
  //     }
  //   }
  // },
  // Breadcrumb: {
  //   fontSize: '12px',
  // },
  Tree: {
    nodeHeight: '36px',
  },
  Card: {
    titleFontSizeMedium: '16px',
    borderRadius: '4px',
    // paddingSmall: '8px',
  },
  Menu: {
    // fontSize: '12px',
    itemIconColorChildActiveInverted: '#18a058',
    itemIconColorChildActiveHoverInverted: '#18a058',
  },
  Tabs: {
    closeIconSize: '12px',
    tabBorderColor: 'transparent',
    tabPaddingMediumCard: '8px 12px',
    tabPaddingSmallCard: '6px 12px',
    tabFontSizeSmall: '12px',
  },
  Table: {
    thPaddingMedium: '6px 8px',
    tdPaddingMedium: '6px 8px',
  },
  Form: {
    labelFontSizeLeftSmall: '12px',
    labelFontSizeLeftMedium: '13px',
    labelFontSizeTopLarge: '14px',
    feedbackFontSizeSmall: '10px',
    feedbackFontSizeMedium: '12px',
    feedbackFontSizeLarge: '14px',
    feedbackHeightSmall: '16px',
    feedbackHeightMedium: '20px',
    feedbackHeightLarge: '24px',
  },
  Drawer: {
    titleFontSize: '16px',
    boxShadow: 'none',
    borderRadius: 'none',
  },
  // Input: {
  //   paddingMedium: '16px',
  //   // textColorDisabled: 'rgb(31, 34, 37)'
  // },
  Button: {
    paddingMedium: '0 16px',
    paddingLarge: '0 20px',
    paddingSmall: '0 12px',
  },
  Progress: {
    railHeight: '6px',
  },
  Checkbox: {
    textColor: '#606266',
  },
  Alert: {
    fontSize: '12px',
    border: 'none',
    borderInfo: 'none',
    borderSuccess: 'none',
    borderWarning: 'none',
    borderError: 'none',
  },
  Anchor: {
    linkFontSize: '12px',
    linkColor: 'transparent',
    railColorActive: '#18a058',
    linkPadding: '0 0 0 10px',
    railWidth: '4px',
    railColor: 'rgba(219, 219, 223, 0)',
  },
  DataTable: {
    thPaddingMedium: '6px 8px',
    tdPaddingMedium: '6px 8px',
    borderRadius: '0',
  },
}

export const darkThemeOverrides: GlobalThemeOverrides = {
  ...globalVariables,
  common: {
    ...globalVariables.common,
  },
  Drawer: {
    color: 'rgb(24,24,28)',
    boxShadow: 'none',
  },
  Radio: {
    ...globalVariables.Radio,
    buttonColorActive: 'rgba(99, 226, 183, 0.16)',
    buttonTextColorActive: '#63e2b7',
  },
  DataTable: {
    ...globalVariables.DataTable,
    thColor: 'rgba(38, 38, 42, 1)',
    thColorModal: 'rgba(38, 38, 42, 1)',
  },
  Table: {
    ...globalVariables.Table,
    thColor: 'rgba(38, 38, 42, 1)',
    thColorModal: 'rgba(38, 38, 42, 1)',
  },
}

export const lightThemeOverrides: GlobalThemeOverrides = {
  ...globalVariables,
  common: {
    ...globalVariables.common,
  },
  Drawer: {
    color: 'rgba(245,247,245,1)',
    boxShadow: 'none',
  },
  Radio: {
    ...globalVariables.Radio,
    buttonColorActive: 'rgba(24, 160, 88, 0.16)',
    buttonTextColorActive: '#18a058',
  },
  Layout: {
    ...globalVariables.Layout,
    colorEmbedded: 'rgba(245,247,245,1)',
  },
  Tag: {
    ...globalVariables.Tag,
    colorBordered: 'rgba(245,247,245,1)',
  },
  DataTable: {
    ...globalVariables.DataTable,
    thColor: 'rgba(250, 250, 252, 1)',
    thColorModal: 'rgba(250, 250, 252, 1)',
  },
  Table: {
    ...globalVariables.Table,
    thColor: 'rgba(250, 250, 252, 1)',
    thColorModal: 'rgba(250, 250, 252, 1)',
  },
  Tabs: {
    ...globalVariables.Tabs,
    // tabColor: '#fff',
  },
  List: {
    ...globalVariables.List,
    colorHover: 'rgba(24, 160, 88, 0.16)',
  },
}
