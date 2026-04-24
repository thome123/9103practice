//
//  ContentView.swift
//  9105practice
//
//  Created by zhangwang on 24/4/2026.
//

import SwiftUI

struct ContentView: View {
    @Binding var document: _105practiceDocument

    var body: some View {
        TextEditor(text: $document.text)
    }
}

#Preview {
    ContentView(document: .constant(_105practiceDocument()))
}
