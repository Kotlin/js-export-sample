import {useState, useEffect, useMemo} from 'react';
import {UsersViewModel} from 'kmp-lib/shared/com/github/jetbrains/jsexport/SuspendExample.export.mjs';
import {calculateHashWith} from 'kmp-lib/shared/com/github/jetbrains/jsexport/ReverseImportExample.export.mjs';
import {useClassFromA, useClassFromB, MyClass, sum} from 'kmp-lib/shared/com/github/jetbrains/jsexport/Common.export.mjs';
import type {User} from 'kmp-lib/shared/com/github/jetbrains/jsexport/SuspendExample.export.mjs';
import type {Platform} from 'kmp-lib/shared/com/github/jetbrains/jsexport/ReverseImportExample.export.mjs';
import './App.css';

// Provide a JS-native implementation of Platform to Kotlin (reverse import)
class JsPlatform implements Platform {
  md5hasher(input: string): string {
    return btoa(input);
  }
}

function UsersDetailView({ onClose, viewModel }: { onClose: () => void, viewModel: UsersViewModel }) {
  const [users, setUsers] = useState<readonly User[]>([]);

  useEffect(() => {
    viewModel.loadUsers().then((loaded) => setUsers(loaded.asJsReadonlyArrayView()));
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Users</h2>
        <ul className="users-list">
          {users.map((user, i) => (
            <li key={i}>{user.name} aged: {user.age}</li>
          ))}
        </ul>
        <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export function App() {
  const platform = useMemo(() => new JsPlatform(), []);
  const viewModel = useMemo(() => new UsersViewModel(), []);
  const [loadedUsers, setLoadedUsers] = useState<readonly User[] | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Different modules
  const moduleA = useClassFromA();
  const moduleB = useClassFromB();

  // Typealias / nested class
  const myClass = new MyClass(5);
  const nested = new MyClass.Nested(6);

  // Top-level function
  const sumResult = sum(myClass, nested);

  // Reverse import: provide a JS-only closure to Kotlin
  const hash = calculateHashWith(platform);

  // Suspend call
  useEffect(() => {
    viewModel.loadUsers().then((users) => setLoadedUsers(users.asJsReadonlyArrayView()));
  }, []);

  return (
    <div className="app">
      <p>Module A: {moduleA.hello()}</p>
      <p>Module B: {moduleB.hello()}</p>
      <p>Type alias class is {nested.nestedProperty}</p>
      <p>The sum is: {sumResult}</p>
      <p>Demonstration of &quot;JS-only library&quot; usage from Kotlin: {hash.value}</p>
      {loadedUsers === null ? (
        <p>Loading of Users is called</p>
      ) : (
        <p>Loaded Users: {loadedUsers.map((u) => u.name).join(', ')}</p>
      )}
      <button className="show-button" onClick={() => setShowDetails(true)}>Show users</button>
      {showDetails && <UsersDetailView
          viewModel={viewModel}
          onClose={() => setShowDetails(false)} />
      }
    </div>
  );
}
