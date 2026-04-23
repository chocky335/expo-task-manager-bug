// Import the module that registers our background task *before* expo-router's
// entry runs. Expo Router evaluates routes lazily, so defineTask() calls that
// live inside a route file (here: app/index.tsx -> app/lib/backgroundTask.ts)
// never run during headless background-task wake-ups. Importing it here puts
// the defineTask() + AppRegistry.registerHeadlessTask('expo-task-manager')
// side-effects into the initial bundle evaluation path.
import './app/lib/backgroundTask'

import 'expo-router/entry'
