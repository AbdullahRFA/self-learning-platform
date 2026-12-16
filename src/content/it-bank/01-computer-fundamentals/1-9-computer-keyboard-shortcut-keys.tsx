import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function KeyboardShortcutLesson() {
  return (
    <TopicLesson
      title="Computer Keyboard Shortcut Keys"
      definition="A keyboard shortcut is a key combination that invokes a command in an operating system or application. The same combination can perform different actions in different programs."
      concept={
        <>
          <p>
            <strong>Windows and Explorer.</strong> Win+L locks the session;
            Win+D shows or hides the desktop; Win+E opens File Explorer; Win+R
            opens Run; Ctrl+Shift+Esc opens Task Manager; Alt+Tab switches open
            windows. Shift+Delete bypasses the Recycle Bin for ordinary local
            file deletion, so use it carefully.
          </p>
          <p>
            <strong>Word.</strong> Ctrl+Shift+N applies the Normal style; Ctrl+H
            opens Find and Replace; Ctrl+K inserts a hyperlink; Ctrl+[ decreases
            selected text font size by one point and Ctrl+] increases it.
            Keyboard shortcuts can vary with app, platform, version, and
            keyboard layout.
          </p>
          <p>
            <strong>Browser (Chrome on Windows/Linux).</strong> Ctrl+Shift+T
            reopens recently closed tabs. Ctrl+F5 commonly reloads a page while
            bypassing cached content in desktop browsers, though exact behavior
            can vary. In Chrome, Ctrl+H opens browsing history and Ctrl+K
            focuses search/address entry; Ctrl+Shift+N opens an Incognito
            window. Do not confuse Ctrl+Shift+N in Chrome with Word&apos;s
            Normal style shortcut.
          </p>
        </>
      }
      headers={["Shortcut", "Context", "Action"]}
      rows={[
        ["Win+L / Win+D", "Windows", "Lock / show or hide desktop"],
        ["Win+E / Win+R", "Windows", "File Explorer / Run"],
        [
          "Ctrl+Shift+Esc / Alt+Tab",
          "Windows",
          "Task Manager / switch windows",
        ],
        ["Shift+Delete", "Windows Explorer", "Delete without Recycle Bin"],
        ["Ctrl+Shift+N", "Word / Chrome", "Normal style / Incognito window"],
        ["Ctrl+H / Ctrl+K", "Word", "Find and Replace / insert hyperlink"],
        ["Ctrl+[ / Ctrl+]", "Word", "Decrease / increase font by one point"],
        [
          "Ctrl+Shift+T / Ctrl+F5",
          "Browser",
          "Reopen closed tab / reload bypassing cache",
        ],
      ]}
      diagramTitle="Resolve a shortcut by context"
      diagram={[
        {
          description: "Identify the active application",
          content: (
            <p>
              Windows desktop, File Explorer, Word, and browser have separate
              command maps.
            </p>
          ),
        },
        {
          description: "Match the key combination",
          content: (
            <p>For Ctrl+Shift+N, check whether Word or Chrome has focus.</p>
          ),
        },
        {
          description: "Apply the context-specific action",
          content: <p>Word: Normal style. Chrome: new Incognito window.</p>,
        },
        {
          description: "Check consequence before destructive action",
          content: (
            <p>
              Shift+Delete bypasses Recycle Bin for ordinary local deletion.
            </p>
          ),
        },
      ]}
      problem="In Microsoft Word for Windows, a candidate selects a sentence and presses Ctrl+]. What happens, and what does Ctrl+Shift+N do in the same application?"
      steps={[
        "Use the Word shortcut map, not the browser or Windows map.",
        "Ctrl+] increases selected text font size by one point.",
        "Ctrl+Shift+N applies Word&apos;s Normal style.",
      ]}
      answer="Ctrl+] increases font size by one point; Ctrl+Shift+N applies the Normal style."
      code={
        "Windows: Win+L lock | Win+E Explorer | Ctrl+Shift+Esc Task Manager\nWord: Ctrl+H replace | Ctrl+K hyperlink | Ctrl+[ / Ctrl+] font size\nChrome (Windows/Linux): Ctrl+Shift+T restore tab | Ctrl+Shift+N Incognito"
      }
      cards={[
        { front: "What does Win+E open?", back: "File Explorer." },
        {
          front: "What is Ctrl+Shift+N in Word versus Chrome?",
          back: "Word applies Normal style; Chrome on Windows/Linux opens an Incognito window.",
        },
        {
          front: "What caution applies to Shift+Delete?",
          back: "It bypasses the Recycle Bin for ordinary local file deletion, making recovery harder.",
        },
      ]}
      tip="Always identify the active program first. Ctrl+Shift+N is context-dependent; platform and application versions can change shortcut behavior."
    />
  );
}
