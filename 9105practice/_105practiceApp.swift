//
//  _105practiceApp.swift
//  9105practice
//
//  Created by zhangwang on 24/4/2026.
//

import SwiftUI

@main
struct _105practiceApp: App {
    var body: some Scene {
        DocumentGroup(newDocument: _105practiceDocument()) { file in
            ContentView(document: file.$document)
        }
    }
}
