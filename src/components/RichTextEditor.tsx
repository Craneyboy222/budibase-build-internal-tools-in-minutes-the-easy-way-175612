import React, { useState } from 'react';
import { EditorState, ContentState } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(
    EditorState.createWithContent(ContentState.createFromText(''))
  );

  const onChange = (newState: EditorState) => {
    setEditorState(newState);
  };

  return (
    <div className="border p-4 rounded-md">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={onChange}
        plugins={[toolbarPlugin]}
        ariaLabel="Rich text editor"
      />
    </div>
  );
};

export default RichTextEditor;
