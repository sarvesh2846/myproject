declare global {
  interface Window {
    google: {
      translate: {
        TranslateElement: new (options: any, elementId: string) => void
        TranslateElement: {
          InlineLayout: {
            SIMPLE: number
          }
        }
      }
    }
    googleTranslateElementInit: () => void
  }
}

export {}
