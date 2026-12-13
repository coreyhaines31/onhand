import PanelKit
import SwiftUI

/// What the list shows when nothing matches the search, tab or board.
struct EmptyHistory: View {
    let searching: Bool
    let filter: String
    let board: String?
    let paused: Bool
    let ready: Bool

    @Environment(\.panelTheme) private var theme

    var body: some View {
        let message = guidance
        VStack(spacing: 8) {
            Image(systemName: message.symbol)
                .font(.system(size: 26, weight: .light)).foregroundStyle(theme.sub)
                .accessibilityHidden(true)
            Text(message.title).font(PanelFont.condensed(20, .semibold)).foregroundStyle(theme.ink)
                .accessibilityAddTraits(.isHeader)
            Text(message.detail).font(.callout).foregroundStyle(theme.sub).frame(maxWidth: 260)
        }
        .multilineTextAlignment(.center)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }

    private struct Guidance {
        let symbol: String
        let title: String
        let detail: String
    }

    private var guidance: Guidance {
        if !ready {
            return Guidance(symbol: "exclamationmark.triangle", title: "History unavailable",
                            detail: "Quit and reopen On Hand to try again.")
        }
        if searching {
            let detail = filter == "All" ? "Try fewer words or search for the app you copied from."
                : "Choose All to search your entire history, or try fewer words."
            return Guidance(symbol: "magnifyingglass", title: "No matching clips", detail: detail)
        }
        if filter == "Pinned" {
            if board != nil {
                return Guidance(symbol: "pin", title: "No clips on this board",
                                detail: "In All, right-click a clip and choose Pin to Board.")
            }
            return Guidance(symbol: "pin", title: "Keep your favorites close",
                            detail: "In All, select a clip and press ⌘P to keep it from expiring.")
        }
        if paused {
            return Guidance(symbol: "pause.circle", title: "Capture is paused",
                            detail: "Choose Resume above to start saving new clips.")
        }
        switch filter {
        case "Links":
            return Guidance(symbol: "link", title: "No links yet", detail: "Copy a web address from your browser.")
        case "Images":
            return Guidance(symbol: "photo", title: "No images yet",
                            detail: "Copy an image or press ⌃⇧⌘4 to copy part of your screen.")
        case "Sent":
            return Guidance(symbol: "paperplane", title: "No sent messages yet",
                            detail: "Messages you send in apps you choose in Settings › Sent messages appear here.")
        default:
            return Guidance(symbol: "square.on.square.dashed", title: "Ready when you copy",
                            detail: "Copy text, a link, or an image to see it here.")
        }
    }
}
