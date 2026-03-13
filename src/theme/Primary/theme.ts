import { colors } from './colors'

const primaryTheme = {
    token: {
        colorPrimary: colors.primary,
        colorError: colors.rating.low,
        colorTextBase: colors.text.primary,
        colorBgBase: colors.background.card,
        colorBorder: colors.border.muted,
        fontSize: 18,
        paddingXXS: 14,
        colorPrimaryBorder: colors.button.accentBorder,
        borderRadius: 8,
        borderRadiusLG: 12,
    },
    components: {
        Button: {
            primaryColor: colors.text.secondary,
            defaultColor: colors.text.primary,
            fontFamily: 'Inter, sans-serif',
            primaryShadow: '0px 8px 8px rgba(54, 122, 255, 0.03), inset 0px -2px 0px 1px rgba(0, 0, 0, 0.08)',
            paddingInline: 14,
            paddingBlock: 10,
            paddingBlockLg: 16,
            paddingBlockSm: 1.5,
            onlyIconSizeSM: 24,
            onlyIconSizeMD: 22,
            controlHeight: 42,
            controlHeightSM: 27,
            controlHeightLG: 54,
        },
        Input: {
            paddingInline: 16,
            paddingBlock: 14,
            fontSize: 18,
            fontFamily: 'Inter, sans-serif',
            controlHeight: 48,
            controlHeightSM: 28,
            controlHeightLG: 54,
            colorBgContainer: colors.gray.lighter,
            activeBg: colors.background.default,
        },
        Table: {
            headerBg: colors.background.default,
            rowHoverBg: colors.background.light,
            headerColor: colors.text.muted,
            rowSelectedBg: colors.background.default,
            rowSelectedHoverBg: colors.background.default,
        },
        Form: {
            itemMarginBottom: 16
        },
        Card: {
            bodyPadding: 30,
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
            borderRadius: 10,
        },
        Progress: {
            lineBorderRadius: 0,
            motionDurationSlow: '0.05s',
            remainingColor: colors.background.body,
        },
        Checkbox: {
            colorPrimary: colors.background.accent,
            colorPrimaryHover: colors.background.accent,
            borderRadiusSM: 4,
        }
    },
}

export default primaryTheme;

