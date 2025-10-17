function getDemoContent(demoName) {
    let demoContent = '';
    let demoTitle = '';

    
            switch (demoName) {
                case 'empty-editor':
                    demoContent = '';
                    demoTitle = '';
                    break;
                case 'getting-started':
                    demoContent = `<h1 align="left" style="text-align: left;">Introduction</h1><div data-callout="" data-variant="info" class="callout callout-info"><div class="callout-icon"></div><div class="callout-content"><p align="left" style="text-align: left;"><strong>Eddytor</strong> is a framework-agnostic, headless rich text editor that ships as a browser-ready bundle (<code>eddytor.umd.js</code>).<br>The included documentation demonstrates how to initialize it with plain JavaScript to deliver <strong>Notion-style editing</strong> features such as:</p></div></div><ul><li><p align="left" style="text-align: left;">Slash commands</p></li><li><p align="left" style="text-align: left;">Floating toolbars</p></li><li><p align="left" style="text-align: left;">AI rewrite workflows</p></li><li><p align="left" style="text-align: left;">Import/export modals</p></li><li><p align="left" style="text-align: left;">Media uploads</p></li><li><p align="left" style="text-align: left;">Table and chart blocks</p></li></ul><p align="left" style="text-align: left;">Eddytor can be embedded in any web application — whether you’re using <strong>vanilla JavaScript</strong> or progressively enhancing server-rendered HTML.</p><hr class="line-separator"><h1 align="left" style="text-align: left;">Installation</h1><p align="left" style="text-align: left;">Eddytor currently does <strong>not</strong> provide a public CDN link or Yarn registry distribution.<br>To use it, you need to <strong>manually download the UMD bundle</strong> from the repository and place it inside your project’s <code>dist/</code> directory.</p><h1 align="left" style="text-align: left;">Manual Download (Recommended)</h1><ol><li><p align="left" style="text-align: left;">Download the latest UMD build from the official repository’s <code>/dist</code> folder.</p></li><li><p align="left" style="text-align: left;">Copy <code>eddytor.umd.js</code> into your project’s <code>js/</code> directory (or any accessible location).</p></li><li><p align="left" style="text-align: left;">Load it in your HTML file as shown below:</p></li></ol><pre class="code-block" data-language="html"><code>&lt;script src="js/eddytor.umd.js"&gt;&lt;/script&gt;</code></pre><p align="left" style="text-align: left;">Make sure that the <code>dist/</code> path is correct relative to your HTML file so the browser can resolve the script properly.</p><hr class="line-separator"><h1 align="left" style="text-align: left;">Quickstart</h1><p align="left" style="text-align: left;">The snippet below reproduces the behavior of the default demo.<br>It mounts Eddytor inside <code>#my-editor</code>, enables the title field, configures automatic theme detection, wires the AI Rewrite modal, and generates a textarea for form submission.</p><pre class="code-block" data-language="html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en" data-theme-mode="light"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8" /&gt;
    &lt;title&gt;Eddytor Quickstart&lt;/title&gt;
    &lt;script src="dist/eddytor.umd.js"&gt;&lt;/script&gt;
  &lt;/head&gt;
  &lt;body&gt;

    &lt;div id="my-editor"&gt;&lt;/div&gt;

    &lt;script&gt;
      const editor = Eddytor.init('#my-editor', {
        
        title: {
          enabled: true,
          placeholder: 'Enter document title…',
          initialValue: 'My First Eddytor Doc',
        },
        themeConfig: {
          observeElement: 'html',
          attribute: 'data-theme-mode',
          darkValue: 'dark',
          lightValue: 'light',
          default: 'light',
        },
        textarea: {
          generate: true,
          name: 'content',
        }
       
      });
      console.log('Eddytor initialized:', editor.getContent());
    &lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre><hr class="line-separator"><p align="left" style="text-align: left;"></p><p align="left" style="text-align: left;"></p>`;
                    

                    demoTitle = 'Getting Started';
                    break;



                case 'feature-configurations':
                    demoContent = `<div data-callout="" data-variant="info" class="callout callout-info"><div class="callout-icon"></div><div class="callout-content"><p align="left" style="text-align: left;">Each Eddytor feature (images, video, AI, TOC, etc.) can be customized through the <code>Eddytor.init</code> configuration object.</p></div></div><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Feature</p></th><th><p align="left" style="text-align: left;">Default Behavior</p></th><th><p align="left" style="text-align: left;">API-Driven Option</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><strong>Image</strong></p></td><td><p align="left" style="text-align: left;">Base64 inline storage</p></td><td><p align="left" style="text-align: left;"><code>image.upload.api</code></p></td><td><p align="left" style="text-align: left;">Configure external uploads (e.g., S3, Supabase, REST API)</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Video</strong></p></td><td><p align="left" style="text-align: left;">URL only</p></td><td><p align="left" style="text-align: left;"><code>video.upload.mode = 'both'</code></p></td><td><p align="left" style="text-align: left;">Enables both URL and API upload support</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>TOC</strong></p></td><td><p align="left" style="text-align: left;">Requires <code>.toc-block</code> container</p></td><td><p align="left" style="text-align: left;"><code>editorId</code> linkage</p></td><td><p align="left" style="text-align: left;">Auto-generates a document table of contents</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>AI Rewrite</strong></p></td><td><p align="left" style="text-align: left;">Disabled</p></td><td><p align="left" style="text-align: left;"><code>aiRewrite.enabled = true</code></p></td><td><p align="left" style="text-align: left;">Connects to an API for smart content rewriting</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Title</strong></p></td><td><p align="left" style="text-align: left;">Disabled</p></td><td><p align="left" style="text-align: left;"><code>title.enabled = true</code></p></td><td><p align="left" style="text-align: left;">Adds a customizable document title</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Placeholder</strong></p></td><td><p align="left" style="text-align: left;">Enabled</p></td><td><p align="left" style="text-align: left;"><code>placeholder.text</code></p></td><td><p align="left" style="text-align: left;">Guides users when blocks are empty</p></td></tr></tbody></table><div data-callout="" data-variant="tip" class="callout callout-tip"><div class="callout-icon"></div><div class="callout-content"><h1 align="left" style="text-align: left;">Tip</h1><p align="left" style="text-align: left;">Eddytor defaults to <strong>Base64 encoding</strong> for images and videos.<br>For production environments, configure <strong>upload APIs</strong> for better performance and content control.</p></div></div><hr class="line-separator"><p align="left" style="text-align: left;"></p><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Table of Contents (TOC)</span></strong></h1><p align="left" style="text-align: left;">Eddytor includes built-in TOC support via <code>toc</code> node view (<code>src/lib/utils/TOCNodeView.ts</code>).</p><h1 align="left" style="text-align: left;">Setup Example</h1><pre class="code-block" data-language="html"><code>&lt;div id="parent-editor-container"&gt;
  &lt;div class="toc-block" style="height: 100%;"&gt;
    &lt;div style="display: none;"&gt;
      &lt;a class="toc-item" href="#getting-started" target="_self"&gt;Getting Started Guide&lt;/a&gt;
      &lt;a class="toc-item" href="#installation" target="_self"&gt;Installation &amp; Setup&lt;/a&gt;
    &lt;/div&gt;
    &lt;form style="height: 100%;"&gt;
      &lt;div id="my-editor"&gt;&lt;/div&gt;
    &lt;/form&gt;
  &lt;/div&gt;
&lt;/div&gt;

&lt;script&gt;
  Eddytor.init('#my-editor', {
    editorId: 'parent-editor-container'
  });
&lt;/script&gt;
</code></pre><h1 align="left" style="text-align: left;">Requirements Summary</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Requirement</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><strong>Parent container</strong></p></td><td><p align="left" style="text-align: left;">Needs an <code>id</code>, passed as <code>editorId</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Sibling <code>.toc-block</code></strong></p></td><td><p align="left" style="text-align: left;">Must exist to render TOC node</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Valid <code>.toc-item</code> links</strong></p></td><td><p align="left" style="text-align: left;">Each anchor must have a valid <code>href</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Automatic exclusion</strong></p></td><td><p align="left" style="text-align: left;"><code>/toc</code> command is hidden if <code>.toc-block</code> is missing</p></td></tr></tbody></table><h1 align="left" style="text-align: left;">Read-Only Rendering</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#my-editor', {
  editorId: 'parent-editor-container',
  readOnly: true,
  initialContent: '&lt;div data-toc-node="true"&gt;&lt;/div&gt;'
});
</code></pre><hr class="line-separator"><p align="left" style="text-align: left;"></p><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Title</span></strong> </h1><p align="left" style="text-align: left;">Eddytor supports a flexible <strong>title system</strong> with an optional <strong>subtitle</strong> for additional context such as metadata, article summaries, or author info.</p><h1 align="left" style="text-align: left;">Basic Example</h1><pre class="code-block" data-language="javascript"><code>const currentEditor = Eddytor.init('#my-editor', {
  title: {
    enabled: true,
    initialValue: 'Retrieved from Database',
    className: 'editor-title',
    subtitle: {
      enabled: true,
      text: 'This article was loaded from server-side HTML',
      className: 'article-subtitle'
    }
  }
});
</code></pre><hr class="line-separator"><h1 align="left" style="text-align: left;">Configuration Reference</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Property</p></th><th><p align="left" style="text-align: left;">Type</p></th><th><p align="left" style="text-align: left;">Default</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><code>enabled</code></p></td><td><p align="left" style="text-align: left;">boolean</p></td><td><p align="left" style="text-align: left;"><code>false</code></p></td><td><p align="left" style="text-align: left;">Enables the title bar</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>placeholder</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>'Untitled Document'</code></p></td><td><p align="left" style="text-align: left;">Text shown when title is empty</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>initialValue</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>''</code></p></td><td><p align="left" style="text-align: left;">Initial value of the title</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>editable</code></p></td><td><p align="left" style="text-align: left;">boolean</p></td><td><p align="left" style="text-align: left;"><code>true</code></p></td><td><p align="left" style="text-align: left;">Makes title editable or static</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>className</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>''</code></p></td><td><p align="left" style="text-align: left;">CSS class to style the title</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>attributes</code></p></td><td><p align="left" style="text-align: left;">object</p></td><td><p align="left" style="text-align: left;"><code>{}</code></p></td><td><p align="left" style="text-align: left;">Extra HTML attributes</p></td></tr></tbody></table><hr class="line-separator"><h1 align="left" style="text-align: left;">Subtitle Configuration</h1><p align="left" style="text-align: left;">The <code>subtitle</code> property is nested inside <code>title</code> and controls a secondary line of text below the main document title.</p><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Property</p></th><th><p align="left" style="text-align: left;">Type</p></th><th><p align="left" style="text-align: left;">Default</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><code>enabled</code></p></td><td><p align="left" style="text-align: left;">boolean</p></td><td><p align="left" style="text-align: left;"><code>false</code></p></td><td><p align="left" style="text-align: left;">Enables the subtitle display</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>text</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>''</code></p></td><td><p align="left" style="text-align: left;">The subtitle text content</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>className</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>''</code></p></td><td><p align="left" style="text-align: left;">CSS class for subtitle styling</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>editable</code></p></td><td><p align="left" style="text-align: left;">boolean</p></td><td><p align="left" style="text-align: left;"><code>false</code></p></td><td><p align="left" style="text-align: left;">Whether the subtitle can be edited directly</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>attributes</code></p></td><td><p align="left" style="text-align: left;">object</p></td><td><p align="left" style="text-align: left;"><code>{}</code></p></td><td><p align="left" style="text-align: left;">Custom HTML attributes for the subtitle element</p></td></tr></tbody></table><hr class="line-separator"><h1 align="left" style="text-align: left;">Examples</h1><h1 align="left" style="text-align: left;">Simple Title + Subtitle</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  title: {
    enabled: true,
    initialValue: 'Eddytor Configuration Overview',
    subtitle: {
      enabled: true,
      text: 'Last updated October 2025'
    }
  }
});
</code></pre><h1 align="left" style="text-align: left;">🎨 Styled Subtitle</h1><p align="left" style="text-align: left;">Add styling via CSS classes to customize typography and layout.</p><pre class="code-block" data-language="css"><code>.article-subtitle {
  font-size: 0.9rem;
  color: #64748b;
  margin-top: -0.25rem;
  font-style: italic;
}
</code></pre><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  title: {
    enabled: true,
    className: 'editor-title',
    subtitle: {
      enabled: true,
      text: 'This article was loaded from server-side HTML',
      className: 'article-subtitle'
    }
  }
});
</code></pre><h1 align="left" style="text-align: left;">🔒 Read-Only Title with Subtitle</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  title: {
    enabled: true,
    editable: false,
    initialValue: 'Server Rendered Document',
    subtitle: {
      enabled: true,
      text: 'Read-only display',
      editable: false
    }
  }
});
</code></pre><hr class="line-separator"><div data-callout="" data-variant="tip" class="callout callout-tip"><div class="callout-icon"></div><div class="callout-content"><h1 align="left" style="text-align: left;">Tips</h1><ul><li><p align="left" style="text-align: left;">Use subtitles to show <strong>metadata</strong>, <strong>update times</strong>, or <strong>brief summaries</strong>.</p></li><li><p align="left" style="text-align: left;">When saving content to your backend, both <code>title.initialValue</code> and <code>subtitle.text</code> can be persisted and restored.</p></li><li><p align="left" style="text-align: left;">Combine with the <strong>themeConfig</strong> to adjust subtitle colors automatically in light/dark mode.</p></li><li><p align="left" style="text-align: left;">For accessibility, add <code>aria-label</code> attributes to both title and subtitle if needed.</p></li></ul></div></div><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Placeholder </span></strong></h1><p align="left" style="text-align: left;">Placeholders provide visual cues for empty blocks or editors.</p><pre class="code-block" data-language="javascript"><code>Eddytor.init('#my-editor', {
  placeholder: {
    text: 'Type / for commands or click + to open the menu',
    className: 'eddytor-placeholder',
    showForEmptyBlocks: true,
    showOnFocus: true,
    style: { color: '#94a3b8', pointerEvents: 'none' }
  }
});
</code></pre><h1 align="left" style="text-align: left;">Supported <code>text</code> Formats</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Type</p></th><th><p align="left" style="text-align: left;">Example</p></th></tr><tr><td><p align="left" style="text-align: left;">Plain string</p></td><td><p align="left" style="text-align: left;"><code>'Type something...'</code></p></td></tr><tr><td><p align="left" style="text-align: left;">HTML string</p></td><td><p align="left" style="text-align: left;"><code>'&lt;span&gt;Type &lt;b&gt;/&lt;/b&gt; for commands&lt;/span&gt;'</code></p></td></tr><tr><td><p align="left" style="text-align: left;">Function</p></td><td><p align="left" style="text-align: left;"><code>() =&gt; '&lt;span&gt;Dynamic placeholder&lt;/span&gt;'</code></p></td></tr><tr><td><p align="left" style="text-align: left;">Object with <code>__html</code></p></td><td><p align="left" style="text-align: left;"><code>{ __html: '&lt;b&gt;HTML content&lt;/b&gt;' }</code></p></td></tr><tr><td><p align="left" style="text-align: left;">HTMLElement</p></td><td><p align="left" style="text-align: left;">A created DOM node</p></td></tr></tbody></table><hr class="line-separator"><p align="left" style="text-align: left;"></p><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">AI Rewrite </span></strong></h1><p align="left" style="text-align: left;">Eddytor integrates optional <strong>AI rewriting</strong> through an external API.</p><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  aiRewrite: {
    enabled: true,
    apiEndpoint: '/api/ai/rewrite',
    apiMethod: 'POST',
    headers: {
      Authorization: 'Bearer YOUR_API_TOKEN',
      'X-User-ID': 'user-123'
    },
    requestTransform: (content) =&gt; ({ content, format: 'html' }),
    responseTransform: (res) =&gt; res.content || res.data?.content,
    onStart: (len) =&gt; console.log('Starting AI rewrite of', len, 'characters'),
    onComplete: (rewritten) =&gt; console.log('AI rewrite done. New length:', rewritten.length),
    onError: (error) =&gt; console.error('AI rewrite failed:', error)
  }
});
</code></pre><h1 align="left" style="text-align: left;">Mock API Example</h1><pre class="code-block" data-language="json"><code>POST /api/ai/rewrite
{
  "content": "&lt;p&gt;HTML content...&lt;/p&gt;",
  "format": "html"
}

→ {
  "content": "&lt;p&gt;Rewritten HTML content...&lt;/p&gt;"
}
</code></pre><hr class="line-separator"><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Image</span></strong></h1><p align="left" style="text-align: left;">By default, Eddytor stores images as <strong>Base64 inline data</strong>.<br>For production, you can define a custom upload API.</p><h1 align="left" style="text-align: left;">Default (Base64)</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  image: {
    upload: { mode: 'base64' } // default
  }
});
</code></pre><h1 align="left" style="text-align: left;">Using API Upload</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  image: {
    upload: {
      mode: 'api',
      endpoint: '/api/upload/image',
      field: 'file',
      method: 'POST',
      headers: {
        Authorization: 'Bearer token123'
      },
      responseKey: 'url' // key in API response that holds image URL
    }
  }
});
</code></pre><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Property</p></th><th><p align="left" style="text-align: left;">Type</p></th><th><p align="left" style="text-align: left;">Default</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><code>mode</code></p></td><td><p align="left" style="text-align: left;"><code>'base64' | 'api'</code></p></td><td><p align="left" style="text-align: left;"><code>'base64'</code></p></td><td><p align="left" style="text-align: left;">Upload strategy</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>endpoint</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>null</code></p></td><td><p align="left" style="text-align: left;">API upload URL</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>field</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>'file'</code></p></td><td><p align="left" style="text-align: left;">Form field name</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>method</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>'POST'</code></p></td><td><p align="left" style="text-align: left;">HTTP method</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>headers</code></p></td><td><p align="left" style="text-align: left;">object</p></td><td><p align="left" style="text-align: left;"><code>{}</code></p></td><td><p align="left" style="text-align: left;">Optional request headers</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>responseKey</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>'url'</code></p></td><td><p align="left" style="text-align: left;">Path to the uploaded file URL in API response</p></td></tr></tbody></table><hr class="line-separator"><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Video </span></strong></h1><p align="left" style="text-align: left;">Videos default to <strong>URL-only mode</strong>, but you can enable both URL and API upload.</p><h1 align="left" style="text-align: left;">Default (URL Only)</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  video: {
    upload: { mode: 'url' } // default
  }
});
</code></pre><h1 align="left" style="text-align: left;">API + URL (Both)</h1><pre class="code-block" data-language="javascript"><code>Eddytor.init('#editor', {
  video: {
    upload: {
      mode: 'both',
      endpoint: '/api/upload/video',
      method: 'POST',
      responseKey: 'url'
    }
  }
});
</code></pre><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Property</p></th><th><p align="left" style="text-align: left;">Type</p></th><th><p align="left" style="text-align: left;">Default</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><code>mode</code></p></td><td><p align="left" style="text-align: left;"><code>'url' | 'api' | 'both'</code></p></td><td><p align="left" style="text-align: left;"><code>'url'</code></p></td><td><p align="left" style="text-align: left;">Upload strategy</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>endpoint</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>null</code></p></td><td><p align="left" style="text-align: left;">API upload endpoint</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>headers</code></p></td><td><p align="left" style="text-align: left;">object</p></td><td><p align="left" style="text-align: left;"><code>{}</code></p></td><td><p align="left" style="text-align: left;">Custom headers</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>responseKey</code></p></td><td><p align="left" style="text-align: left;">string</p></td><td><p align="left" style="text-align: left;"><code>'url'</code></p></td><td><p align="left" style="text-align: left;">Field containing uploaded video URL</p></td></tr></tbody></table><hr class="line-separator"><div data-callout="" data-variant="tip" class="callout callout-tip"><div class="callout-icon"></div><div class="callout-content"><h1 align="left" style="text-align: left;">Best Practices</h1><ul><li><p align="left" style="text-align: left;">Use <strong>Base64</strong> for demos, <strong>API uploads</strong> for production</p></li><li><p align="left" style="text-align: left;">Always define an <code>editorId</code> for TOC and AI-related features</p></li><li><p align="left" style="text-align: left;">Configure <strong>title placeholders</strong> and accessibility attributes</p></li><li><p align="left" style="text-align: left;">Keep <strong>placeholder text clear</strong> and action-oriented</p></li><li><p align="left" style="text-align: left;">alidate all external upload API responses to match <code>responseKey</code></p></li></ul></div></div><hr class="line-separator"><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Confluence Import</span></strong></h1><p align="left" style="text-align: left;">The <strong>Confluence Import</strong> feature lets users pull content directly from Confluence pages into Eddytor using the slash command <code>/confluence</code>.<br>It’s fully configurable and designed for SaaS environments with optional backend integration.</p><hr class="line-separator"><div data-callout="" data-variant="info" class="callout callout-info"><div class="callout-icon"></div><div class="callout-content"><p align="left" style="text-align: left;">Enabled through the <code>/confluence</code> slash command&nbsp;<br>By default, the modal automatically connects to the backend endpoints specified via <code>App.svelte</code> props.</p><p align="left" style="text-align: left;">When the user types <code>/confluence</code>, the <strong>Import Confluence Modal</strong> appears and allows importing content via URL or uploaded HTML.</p></div></div><h1 align="left" style="text-align: left;">Backend Endpoints (Expected)</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Method</p></th><th><p align="left" style="text-align: left;">Endpoint</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><code>POST</code></p></td><td><p align="left" style="text-align: left;"><code>/api/confluence/import</code></p></td><td><p align="left" style="text-align: left;">Fetch Confluence page data by URL or uploaded HTML.</p></td></tr><tr><td><p align="left" style="text-align: left;"><code>GET</code></p></td><td><p align="left" style="text-align: left;"><code>/api/integrations/confluence/status</code></p></td><td><p align="left" style="text-align: left;">Optional health check to confirm integration connectivity.</p></td></tr></tbody></table><p align="left" style="text-align: left;">If you’re connecting to a real backend service, ensure that:</p><pre class="code-block"><code>dummyMode = false</code></pre><hr class="line-separator"><h1 align="left" style="text-align: left;">Configuration Options</h1><p align="left" style="text-align: left;">You can customize the integration by passing a <code>confluence</code> configuration block to <code>Eddytor.init()</code>.</p><p align="left" style="text-align: left;">All options are <strong>optional</strong>.<br>Defaults are defined in <code>src/lib/types/confluence.ts</code>.</p><pre class="code-block" data-language="javascript"><code>Eddytor.init('#my-editor', {
        
        confluence: {
          enabled: true,
          dummyMode: false, // Skip status check in demo
          statusEndpoint: '/api/integrations/confluence/status',
          buildStatusRequest: () =&gt; ({ method: 'GET' }),
          importEndpoint: '/api/confluence/import',
          buildImportRequest: (pageUrl) =&gt; ({
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ pageUrl }),
          }),
          importResponseTransform: (data) =&gt; ({
            html: data?.html ?? '',
            fileName: data?.title,
          }),
        },
  
      });</code></pre><hr class="line-separator"><h1 align="left" style="text-align: left;">Option Reference</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Option</p></th><th><p align="left" style="text-align: left;">Type</p></th><th><p align="left" style="text-align: left;">Description</p></th></tr><tr><td><p align="left" style="text-align: left;"><strong>enabled</strong></p></td><td><p align="left" style="text-align: left;"><code>boolean</code></p></td><td><p align="left" style="text-align: left;">Toggle Confluence import slash command.</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>dummyMode</strong></p></td><td><p align="left" style="text-align: left;"><code>boolean</code></p></td><td><p align="left" style="text-align: left;">Skip status checks — treats integration as always connected (useful for demos).</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>statusEndpoint</strong></p></td><td><p align="left" style="text-align: left;"><code>string</code></p></td><td><p align="left" style="text-align: left;">Endpoint to verify if Confluence integration is connected.</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>buildStatusRequest()</strong></p></td><td><p align="left" style="text-align: left;"><code>() =&gt; RequestInit</code></p></td><td><p align="left" style="text-align: left;">Customize how the status request is built (headers, auth, etc.).</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>statusResponseTransform(data)</strong></p></td><td><p align="left" style="text-align: left;"><code>(any) =&gt; boolean</code></p></td><td><p align="left" style="text-align: left;">Define how to interpret the response (should return <code>true</code> if connected).</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>importEndpoint</strong></p></td><td><p align="left" style="text-align: left;"><code>string</code></p></td><td><p align="left" style="text-align: left;">API endpoint for importing Confluence pages.</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>buildImportRequest(pageUrl)</strong></p></td><td><p align="left" style="text-align: left;"><code>(string) =&gt; RequestInit</code></p></td><td><p align="left" style="text-align: left;">Customize the import request (headers, method, body).</p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>importResponseTransform(data)</strong></p></td><td><p align="left" style="text-align: left;"><code>(any) =&gt; { html, fileName }</code></p></td><td><p align="left" style="text-align: left;">Transform backend response into editor-compatible format.</p></td></tr></tbody></table><hr class="line-separator"><div data-callout="" data-variant="info" class="callout callout-info"><div class="callout-icon"></div><div class="callout-content"><h1 align="left" style="text-align: left;">Notes</h1><ul><li><p align="left" style="text-align: left;">When <code>dummyMode</code> is enabled, the modal behaves as if integration is always connected — ideal for testing without backend.</p></li><li><p align="left" style="text-align: left;">The <strong>Import Confluence Modal</strong> internally uses these configuration options for its behavior, so any overrides you pass to <code>Eddytor.init()</code> will cascade automatically.</p></li><li><p align="left" style="text-align: left;">You can implement your own import logic by customizing <code>buildImportRequest</code> and <code>importResponseTransform</code>.</p></li><li><p align="left" style="text-align: left;">Works seamlessly with the <strong>SaaS integration pattern</strong> </p></li></ul></div></div><p align="left" style="text-align: left;"></p><p align="left" style="text-align: left;"></p>`;
                    demoTitle = 'Feature Configurations';
                    break;
                case 'core-concepts':
                    demoContent = `<h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Editor Basics</span></strong></h1><div data-callout="" data-variant="info" class="callout callout-info"><div class="callout-icon"></div><div class="callout-content"><p align="left" style="text-align: left;">Eddytor wraps a <strong>ProseMirror</strong> editor view so you can embed rich text editing inside any DOM element.</p></div></div><p align="left" style="text-align: left;">The demo initializes with:</p><ul><li><p align="left" style="text-align: left;"><code>Eddytor.init(selector, config)</code> to mount the editor</p></li><li><p align="left" style="text-align: left;">A generated hidden <code>&lt;textarea&gt;</code> (via <code>textarea.generate: true</code>) for form submissions</p></li><li><p align="left" style="text-align: left;">Optional title input handled through the <code>title</code> configuration</p></li><li><p align="left" style="text-align: left;">Theme switching driven by an observed attribute (<code>themeConfig.observeElement</code>)</p></li></ul><h1 align="left" style="text-align: left;">Core Principles</h1><ul><li><p align="left" style="text-align: left;"><strong>Focus &amp; Selection</strong> — Use <code>editor.getContent()</code> and <code>editor.getTitleContent()</code> to read values, or access ProseMirror’s view directly via <code>editor._editorView</code> for custom commands or plugin extensions.</p></li><li><p align="left" style="text-align: left;"><strong>Read-Only Mode</strong> — Pass <code>readOnly: true</code> to lock editing. The demo includes a static HTML version to show how toolbars automatically disable in this mode.</p></li><li><p align="left" style="text-align: left;"><strong>Form Integration</strong> — Eddytor can generate its own <code>&lt;textarea&gt;</code> for form submission (<code>textarea.generate: true</code>) so your serialized HTML content is always included in the payload.</p></li></ul><h1 align="left" style="text-align: left;">Lifecycle Helpers</h1><pre class="code-block" data-language="javascript"><code>const editor = Eddytor.init('#my-editor', {
  readOnly: false,
  title: { enabled: true },
  textarea: { generate: true, name: 'content' },
});

// Access the underlying ProseMirror view for low-level manipulation
const view = editor._editorView;
</code></pre><p align="left" style="text-align: left;">If you need to access the <strong>ProseMirror state</strong> or <strong>dispatch transactions</strong>, use the view directly:</p><pre class="code-block" data-language="javascript"><code>view.state.doc;      // Current document node
view.dispatch(...);  // Custom transaction
</code></pre><hr class="line-separator"><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Slash Commands</span></strong></h1><p align="left" style="text-align: left;">Typing <code>/</code> in an empty paragraph opens the <strong>command palette</strong>, letting users insert nodes, media, or AI actions without leaving the keyboard.</p><p align="left" style="text-align: left;">Commands are defined in&nbsp;<code>src/lib/components/slash-menu/config.ts&nbsp;</code>and grouped by functionality:</p><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Group</p></th><th><p align="left" style="text-align: left;">Examples</p></th></tr><tr><td><p align="left" style="text-align: left;"><strong>Text &amp; Layout</strong></p></td><td><p align="left" style="text-align: left;"><code>/heading1</code>, <code>/heading2</code>, <code>/heading3</code>, <code>/orderedList</code>, <code>/bulletList</code>, <code>/checklist</code>, <code>/quote</code>, <code>/code-block</code>, <code>/divider</code>, <code>/hyperlink</code>, <code>/clear-formatting</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Display</strong></p></td><td><p align="left" style="text-align: left;"><code>/table</code> (2×2 to 10×10), <code>/chart</code>, <code>/toc</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Callouts</strong></p></td><td><p align="left" style="text-align: left;"><code>/info-callout</code>, <code>/tip-callout</code>, <code>/warning-callout</code>, <code>/critical-callout</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Media</strong></p></td><td><p align="left" style="text-align: left;"><code>/upload-image</code>, <code>/upload-video</code>, <code>/page-embed</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>Import/Export</strong></p></td><td><p align="left" style="text-align: left;"><code>/confluence</code>, <code>/google-docs</code>, <code>/azure-devops</code>, <code>/ms-word</code>, <code>/export-pdf</code>, <code>/copy-html</code></p></td></tr><tr><td><p align="left" style="text-align: left;"><strong>AI Tools</strong></p></td><td><p align="left" style="text-align: left;"><code>/ai-rewrite</code> (if enabled)</p></td></tr></tbody></table><h1 align="left" style="text-align: left;">Command Registry</h1><p align="left" style="text-align: left;">All commands are registered in <code>initializeCommands.ts</code>, mapping each command ID to a ProseMirror command function.<br>You can register <strong>custom commands</strong> by extending the registry or editing the config file.</p><h1 align="left" style="text-align: left;">Example Usage</h1><pre class="code-block" data-language="javascript"><code>// Programmatically trigger a command
editor.executeCommand('heading1');

// Inside the UI, slash menu handles user selection automatically
</code></pre><hr class="line-separator"><h1 align="left" style="text-align: left;"><strong><span style="font-size: 32px;">Text Formatting</span></strong></h1><p align="left" style="text-align: left;">Eddytor supports both <strong>block-level</strong> and <strong>inline</strong> text formatting through:</p><ul><li><p align="left" style="text-align: left;">The floating toolbar</p></li><li><p align="left" style="text-align: left;">Slash commands</p></li><li><p align="left" style="text-align: left;">Keyboard shortcuts</p></li></ul><h1 align="left" style="text-align: left;">Block-Level Formatting</h1><p align="left" style="text-align: left;">Headings (H1–H3), ordered/bullet/check lists, checklists, block quotes, code blocks, tables, charts, TOC, and callouts.</p><h1 align="left" style="text-align: left;">Inline Formatting</h1><p align="left" style="text-align: left;">Bold, italic, underline, strike-through, inline code, hyperlinks, clear formatting, and text alignment.</p><h1 align="left" style="text-align: left;">Floating Toolbar</h1><p align="left" style="text-align: left;">When text is selected, a contextual toolbar appears, providing quick access to inline formatting and alignment.<br>It uses the same command registry as the slash menu, ensuring consistent behavior between UI actions and keyboard shortcuts.</p><hr class="line-separator"><h1 align="left" style="text-align: left;">Keyboard Shortcuts</h1><p align="left" style="text-align: left;">Default shortcuts follow ProseMirror conventions:</p><pre class="code-block"><code>Ctrl+B  → Bold
Ctrl+I  → Italic
Ctrl+U  → Underline</code></pre><p align="left" style="text-align: left;">Custom keymaps can be registered via plugins to extend or override these defaults.</p><hr class="line-separator"><h1 align="left" style="text-align: left;">Alignment &amp; Clear Formatting</h1><p align="left" style="text-align: left;">Alignment commands (<code>AlignLeftCommand</code>, <code>AlignCenterCommand</code>, <code>AlignRightCommand</code>) update the <code>align</code> attribute on block nodes.<br><code>ClearFormattingCommand</code> removes inline marks and resets block types to <code>paragraph</code> where needed.</p><hr class="line-separator"><h1 align="left" style="text-align: left;">Change Color Theme</h1><p align="left" style="text-align: left;">Eddytor’s design is fully themeable using <strong>CSS variables</strong>.<br>Instead of editing core styles, you can create your own color theme file and include it <strong>after</strong> the main Eddytor CSS.</p><h1 align="left" style="text-align: left;">How to Use</h1><ol><li><p align="left" style="text-align: left;">Copy the code template below into a file (e.g. <code>your-theme.css</code>).</p></li><li><p align="left" style="text-align: left;">Uncomment and change the variable values to match your brand colors or typography.</p></li><li><p align="left" style="text-align: left;">Include your theme after <code>eddytor.css</code>:</p></li></ol><pre class="code-block" data-language="html"><code>&lt;head&gt;
    &lt;meta charset="UTF-8" /&gt;
    &lt;title&gt;Eddytor Quickstart&lt;/title&gt;
    &lt;script src="dist/eddytor.umd.js"&gt;&lt;/script&gt;
    &lt;link rel="stylesheet" href="your-theme.css"&gt;
  &lt;/head&gt;
</code></pre><h1 align="left" style="text-align: left;">Theme Override Template</h1><pre class="code-block" data-language="css"><code>/**
 * Eddytor Theme Override Template
 * 
 * Copy this file and customize the CSS variables to match your brand.
 * Include it AFTER the Eddytor CSS in your HTML:
 * 
 * &lt;link rel="stylesheet" href="path/to/your-custom-theme.css"&gt;
 * 
 * Or import it in your CSS/SCSS:
 * @import 'eddytor.css';
 * @import 'your-custom-theme.css';
 */

:root {
  /* ============================================
     COLORS - LIGHT THEME (DEFAULT)
     ============================================ */
  /* --eddytor-bg-primary: #ffffff; */
  /* --eddytor-bg-secondary: #f7f7f7; */
  /* --eddytor-text-primary: #04041d; */
  /* --eddytor-accent-primary: #795DED; */
}

/* ============================================
   DARK THEME OVERRIDES
   ============================================ */
.dark,
[data-theme="dark"],
[data-theme-mode="dark"] {
  /* --eddytor-bg-primary: #04041D; */
  /* --eddytor-text-primary: #f8fafc; */
  /* --eddytor-accent-primary: #795DED; */
}

/* ============================================
   EXAMPLE CUSTOMIZATIONS
   ============================================ */

/* Example 1: Brand Colors */
/*
:root {
  --eddytor-accent-primary: #ff6b6b;
  --eddytor-accent-hover: #ee5a5a;
  --eddytor-accent-light: #ffe3e3;
}
*/

/* Example 2: Custom Font */
/*
:root {
  --eddytor-font-primary: 'Poppins', sans-serif;
  --eddytor-font-heading: 'Montserrat', sans-serif;
}
*/

/* Example 3: Rounded Design */
/*
:root {
  --eddytor-radius-base: 0.5rem;
  --eddytor-radius-md: 0.75rem;
  --eddytor-radius-lg: 1rem;
  --eddytor-radius-xl: 1.5rem;
}
*/

/* Example 4: Custom Dark Theme */
/*
.dark {
  --eddytor-bg-primary: #1a1a2e;
  --eddytor-bg-secondary: #16213e;
  --eddytor-accent-primary: #e94560;
}
*/
</code></pre><hr class="line-separator"><p align="left" style="text-align: left;"></p><p align="left" style="text-align: left;"></p>`;
                    demoTitle = 'Core Concepts';
                    break;
                case 'meeting-notes':
                    demoContent = `<p align="left" style="text-align: left;"><strong>Date:</strong> October 16, 2025<br><strong>Attendees:</strong> Eddy, Kent, Mira, James</p><hr class="line-separator"><h1 align="left" style="text-align: left;">1. Agenda</h1><ul><li><p align="left" style="text-align: left;">Review current sprint progress</p></li><li><p align="left" style="text-align: left;">Discuss Azure DevOps import feature</p></li><li><p align="left" style="text-align: left;">Plan next sprint tasks</p></li><li><p align="left" style="text-align: left;">Address team blockers</p></li></ul><hr class="line-separator"><h1 align="left" style="text-align: left;">2. Sprint Progress Summary</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Task</p></th><th><p align="left" style="text-align: left;">Owner</p></th><th><p align="left" style="text-align: left;">Status</p></th><th><p align="left" style="text-align: left;">Notes</p></th></tr><tr><td><p align="left" style="text-align: left;">Editor Toolbar Enhancements</p></td><td><p align="left" style="text-align: left;">Eddy</p></td><td><p align="left" style="text-align: left;">✅ Completed</p></td><td><p align="left" style="text-align: left;">Added new dropdown menu for heading styles</p></td></tr><tr><td><p align="left" style="text-align: left;">Azure DevOps Integration</p></td><td><p align="left" style="text-align: left;">Kent</p></td><td><p align="left" style="text-align: left;">🚧 In Progress</p></td><td><p align="left" style="text-align: left;">Testing API endpoints and error handling</p></td></tr><tr><td><p align="left" style="text-align: left;">Documentation Layout</p></td><td><p align="left" style="text-align: left;">Mira</p></td><td><p align="left" style="text-align: left;">🕐 Pending Review</p></td><td><p align="left" style="text-align: left;">Will update sidebar navigation this week</p></td></tr><tr><td><p align="left" style="text-align: left;">Performance Optimization</p></td><td><p align="left" style="text-align: left;">James</p></td><td><p align="left" style="text-align: left;">✅ Completed</p></td><td><p align="left" style="text-align: left;">Reduced bundle size by 15%</p></td></tr></tbody></table><hr class="line-separator"><h1 align="left" style="text-align: left;">3. Discussion Highlights</h1><h1 align="left" style="text-align: left;">🧩 Azure DevOps Import Feature</h1><ul><li><p align="left" style="text-align: left;"><strong>Goal:</strong> Allow users to import work items directly from Azure queries or exported HTML files.</p></li><li><p align="left" style="text-align: left;"><strong>Next Step:</strong> Add customizable config options for status, import, and transform functions.</p></li><li><p align="left" style="text-align: left;"><strong>Assigned To:</strong> Kent</p></li></ul><h1 align="left" style="text-align: left;">📄 Documentation Update</h1><ul><li><p align="left" style="text-align: left;">Include:</p><ul><li><p align="left" style="text-align: left;">Type definitions table</p></li><li><p align="left" style="text-align: left;">Default configuration examples</p></li><li><p align="left" style="text-align: left;">Copy-paste-ready snippets</p></li></ul></li><li><p align="left" style="text-align: left;"><strong>Assigned To:</strong> Mira</p></li></ul><h1 align="left" style="text-align: left;">⚙️ Performance &amp; UI Polish</h1><ul><li><p align="left" style="text-align: left;">Optimize editor initialization.</p></li><li><p align="left" style="text-align: left;">Refactor schema loading logic to reduce blocking scripts.</p></li></ul><hr class="line-separator"><h1 align="left" style="text-align: left;">4. Action Items</h1><table class="modern-table"><tbody><tr><th><p align="left" style="text-align: left;">Task</p></th><th><p align="left" style="text-align: left;">Assignee</p></th><th><p align="left" style="text-align: left;">Deadline</p></th></tr><tr><td><p align="left" style="text-align: left;">Finalize AzureDevOps import config section in docs</p></td><td><p align="left" style="text-align: left;">Kent</p></td><td><p align="left" style="text-align: left;">Oct 20</p></td></tr><tr><td><p align="left" style="text-align: left;">Review and merge doc layout PR</p></td><td><p align="left" style="text-align: left;">Mira</p></td><td><p align="left" style="text-align: left;">Oct 18</p></td></tr><tr><td><p align="left" style="text-align: left;">Prepare next sprint plan</p></td><td><p align="left" style="text-align: left;">Eddy</p></td><td><p align="left" style="text-align: left;">Oct 21</p></td></tr></tbody></table><hr class="line-separator"><h1 align="left" style="text-align: left;">5. Notes / Reminders</h1><ul><li><p align="left" style="text-align: left;">Next meeting: <strong>October 23, 2025 @ 10:00 AM</strong></p></li><li><p align="left" style="text-align: left;">Prepare demo for “Import from Azure DevOps” workflow.</p></li><li><p align="left" style="text-align: left;">Collect feedback from beta users for v1.2 release.</p></li></ul><p align="left" style="text-align: left;"></p><p align="left" style="text-align: left;"></p>`;
                    demoTitle = 'Meeting Notes';
                    break;
            }




return {
    demoContent,
    demoTitle
}

}
