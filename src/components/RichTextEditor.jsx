import { useEffect, useRef, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import Image from '@tiptap/extension-image'
import StarterKit from '@tiptap/starter-kit'

const ResizableImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: '100%',
        parseHTML: element =>
          element.style.width || element.getAttribute('width') || '100%',
        renderHTML: attributes => ({
          style: `width: ${attributes.width};`
        })
      },
      align: {
        default: 'center',
        parseHTML: element => {
          if (element.style.float === 'left') return 'left'
          if (element.style.float === 'right') return 'right'
          return 'center'
        },
        renderHTML: attributes => {
          const align = attributes.align || 'center'
          const width = attributes.width || '100%'
          let style = `width: ${width}; max-width: 100%; height: auto;`

          if (align === 'left') {
            style += ' float: left; margin: 20px 20px 20px 0;'
          } else if (align === 'right') {
            style += ' float: right; margin: 20px 0 20px 20px;'
          } else {
            style += ' display: block; margin: 20px auto;'
          }

          return { style }
        }
      }
    }
  }
})

export default function RichTextEditor({ content, onChange }) {
  const imageInputRef = useRef(null)
  const [imageError, setImageError] = useState('')
  const [imageSelected, setImageSelected] = useState(false)
  const [imageWidth, setImageWidth] = useState(100)
  const [imageAlign, setImageAlign] = useState('center')

  const editor = useEditor({
    extensions: [StarterKit, ResizableImage.configure({ inline: true })],

    content: content || {
      type: 'doc',
      content: [{ type: 'paragraph' }]
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getJSON())
    }
  })

  useEffect(() => {
    if (!editor || !content) return

    if (JSON.stringify(editor.getJSON()) === JSON.stringify(content)) return

    editor.commands.setContent(content, { emitUpdate: false })
  }, [editor, content])

  useEffect(() => {
    if (!editor) return

    function updateImageSelection() {
      const selected = editor.isActive('image')
      setImageSelected(selected)

      if (selected) {
        const attributes = editor.getAttributes('image')
        const width = attributes.width

        setImageWidth(parseInt(width, 10) || 100)
        setImageAlign(attributes.align || 'center')
      }
    }

    editor.on('selectionUpdate', updateImageSelection)
    editor.on('transaction', updateImageSelection)

    updateImageSelection()

    return () => {
      editor.off('selectionUpdate', updateImageSelection)
      editor.off('transaction', updateImageSelection)
    }
  }, [editor])

  function handleImageSelect(event) {
    const file = event.target.files?.[0]

    if (!file) return

    setImageError('')

    if (!file.type.startsWith('image/')) {
      setImageError('Please choose an image file.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError('Please choose an image smaller than 5 MB.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      editor.chain().focus().setImage({
        src: reader.result,
        alt: file.name
      }).run()
    }

    reader.onerror = () => {
      setImageError('Could not read the selected image.')
    }

    reader.readAsDataURL(file)
    event.target.value = ''
  }

  function handleImageResize(event) {
    const width = Number(event.target.value)

    setImageWidth(width)
    editor.chain().focus().updateAttributes('image', {
      width: `${width}%`
    }).run()
  }

  function handleImageAlignment(align) {
    setImageAlign(align)
    editor.chain().focus().updateAttributes('image', {
      align
    }).run()
  }

  if (!editor) return null

  return (
    <div className="rich-editor">
      <div className="editor-toolbar">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({
            level: 2
          }).run()}
        >
          Heading
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          Bullet List
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          Numbered List
        </button>

        <button
          type="button"
          onClick={() => imageInputRef.current?.click()}
        >
          Add Image
        </button>

        <input
          ref={imageInputRef}
          className="image-file-input"
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
        />

        {imageSelected && (
          <>
            <label className="image-width-control">
              Image width
              <input
                type="range"
                min="25"
                max="100"
                step="5"
                value={imageWidth}
                onChange={handleImageResize}
              />
              <span>{imageWidth}%</span>
            </label>

            <div className="image-align-controls" aria-label="Image alignment">
              <button
                type="button"
                className={imageAlign === 'left' ? 'active' : ''}
                aria-pressed={imageAlign === 'left'}
                onClick={() => handleImageAlignment('left')}
              >
                Left
              </button>

              <button
                type="button"
                className={imageAlign === 'center' ? 'active' : ''}
                aria-pressed={imageAlign === 'center'}
                onClick={() => handleImageAlignment('center')}
              >
                Center
              </button>

              <button
                type="button"
                className={imageAlign === 'right' ? 'active' : ''}
                aria-pressed={imageAlign === 'right'}
                onClick={() => handleImageAlignment('right')}
              >
                Right
              </button>
            </div>
          </>
        )}
      </div>

      {imageError && (
        <p className="image-error" role="alert">
          {imageError}
        </p>
      )}

      <EditorContent editor={editor} />
    </div>
  )
}