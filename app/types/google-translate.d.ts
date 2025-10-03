declare global {
  interface GoogleTranslateElementConstructor {
    new (options: any, elementId: string): void
    InlineLayout: {
      SIMPLE: number
    }
  }

  interface Window {
    google: {
      translate: {
        TranslateElement: GoogleTranslateElementConstructor
      }
    }
    googleTranslateElementInit: () => void
  }
}

export {}
