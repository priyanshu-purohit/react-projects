import { type BaseEditor } from 'slate';
import { ReactEditor } from 'slate-react';
import React, { useState, useMemo } from 'react';
import { createEditor } from 'slate';
import { Slate, Editable, withReact } from 'slate-react';



// Define your custom element types
type CustomElement = { type: 'paragraph'; children: CustomText[] };

// Define your custom text types (e.g., for marks like bold, italic)
type CustomText = { text: string; bold?: boolean; italic?: boolean };

// Extend Slate's built-in types with your custom types
declare module 'slate' {
    interface CustomTypes {
        Editor: BaseEditor & ReactEditor;
        Element: CustomElement;
        Text: CustomText;
    }
}



const MySlateEditor: React.FC = () => {
    // Create a memoized editor instance with the React plugin
    const editor = useMemo(() => withReact(createEditor()), []);

    // Initial value for the editor
    const [value, setValue] = useState<CustomElement[]>([
        {
            type: 'paragraph',
            children: [{ text: 'This is some initial text.' }],
        },
    ]);


    return (
    <Slate editor={editor} value={value} onChange={newValue => setValue(newValue as CustomElement[])}>
      <Editable
        placeholder="Enter some rich text..."
        // You can add custom renderers here for elements and marks
        // renderElement={renderElement}
        // renderLeaf={renderLeaf}
      />
    </Slate>
  );


   
};