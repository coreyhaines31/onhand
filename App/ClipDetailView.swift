import AppKit
import OnHandCore
import PanelKit
import SwiftUI

struct ClipDetailView: View {
    let clip: Clip
    let copied: Bool
    let image: NSImage?
    let onCopy: () -> Void
    let onPin: () -> Void
    private let previewLimit = 40_000
    @Environment(\.panelTheme) private var theme

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            VStack(alignment: .leading, spacing: 4) {
                HStack(spacing: 6) {
                    Image(systemName: symbol).font(.system(size: 11, weight: .semibold))
                        .accessibilityHidden(true)
                    Text(clip.kind.rawValue.capitalized)
                        .font(PanelFont.condensed(12, .semibold)).tracking(12 * 0.2).textCase(.uppercase)
                    Spacer()
                    Text(ByteCountFormatter.string(fromByteCount: byteCount, countStyle: .file))
                        .font(.system(size: 11)).monospacedDigit()
                }.foregroundStyle(theme.ink2)
                Text("From \(clip.source) · \(clip.createdAt.formatted(date: .abbreviated, time: .shortened))")
                    .font(.system(size: 11.5)).foregroundStyle(theme.sub)
            }
            .padding(.horizontal, 14).padding(.top, 12).padding(.bottom, 8)
            ScrollView {
                Group {
                    if clip.kind == .image {
                        imagePreview
                    } else {
                        Text(String(clip.text.prefix(previewLimit)))
                            .font(.system(size: 12.5)).textSelection(.enabled)
                            .frame(maxWidth: .infinity, alignment: .leading)
                    }
                }.padding(12).foregroundStyle(theme.ink)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(
                RoundedRectangle(cornerRadius: 6).fill(theme.field)
                    .overlay(RoundedRectangle(cornerRadius: 6).strokeBorder(theme.line, lineWidth: 1))
            )
            .clipShape(RoundedRectangle(cornerRadius: 6))
            .padding(.horizontal, 14)
            if clip.text.count > previewLimit {
                Text("Showing the first 40,000 characters. Copy includes the full clip.")
                    .font(.system(size: 11)).foregroundStyle(theme.sub)
                    .padding(.horizontal, 14).padding(.top, 8)
            }
            HStack(spacing: 8) {
                Button(action: onPin) {
                    Label(clip.isPinned ? "Unpin" : "Pin", systemImage: clip.isPinned ? "pin.slash" : "pin")
                }
                .buttonStyle(PanelButtonStyle(.secondary))
                .keyboardShortcut("p", modifiers: .command)
                Button(copied ? "Copied" : "Copy", action: onCopy)
                    .buttonStyle(PanelButtonStyle(.primary, wide: true))
                    .keyboardShortcut(.defaultAction)
            }
            .padding(.horizontal, 14).padding(.top, 12).padding(.bottom, 14)
        }
    }

    private var imagePreview: some View {
        VStack(alignment: .leading, spacing: 10) {
            if let image {
                Image(nsImage: image).resizable().scaledToFit().accessibilityLabel("Copied image preview")
            } else {
                Label("Image unavailable. Try copying it again from the original app.",
                      systemImage: "exclamationmark.triangle").font(.callout)
            }
            if let text = clip.recognizedText, !text.isEmpty {
                Text("Text in image")
                    .font(PanelFont.condensed(11, .semibold)).tracking(2).textCase(.uppercase)
                    .foregroundStyle(theme.sub).accessibilityAddTraits(.isHeader)
                Text(text).font(.body).textSelection(.enabled)
                Text("Select text and press ⌘C. Copy below copies the image.")
                    .font(.caption).foregroundStyle(theme.sub)
            } else if image != nil {
                Text(clip.recognizedText == nil ? "Looking for text in this image…" : "No text available to select.")
                    .font(.callout).foregroundStyle(theme.sub)
            }
        }.frame(maxWidth: .infinity, alignment: .leading)
    }

    private var byteCount: Int64 { Int64(clip.data.count + clip.text.utf8.count) }

    private var symbol: String {
        switch clip.kind {
        case .text: "text.alignleft"
        case .link: "link"
        case .image: "photo"
        }
    }
}
