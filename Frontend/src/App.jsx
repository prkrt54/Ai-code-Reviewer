import './App.css';
import 'prismjs/themes/prism-tomorrow.css';
import Prism from 'prismjs';
import Editor from 'react-simple-code-editor';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

import 'prismjs/components/prism-javascript';

const App = () => {
  const [code, setCode] = useState(`function sum(){
  return 1 + 2;
}`)

  const [review, setReview] = useState('');

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  async function reviewCode(){
    const response = await axios.post('http://localhost:3000/ai/get-review', { code });
    setReview(response.data);
  }

  return (
    <>
    <main>
      <div className="left">
        <div className="code">
          <Editor
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => Prism.highlight(code, Prism.languages.javascript)}
            padding={10}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: 14,
              color: '#f8f8f2',
              borderRadius: '0.7rem',
              overflow: 'auto',
            }}
          />
        </div>
        <div
         onClick={reviewCode}
         className="review">Review</div>
      </div>
      <div className="right">
        <Markdown
          rehypePlugins={[rehypeHighlight]}
        >{review}</Markdown>
      </div>
    </main>
    </>
  )
}

export default App