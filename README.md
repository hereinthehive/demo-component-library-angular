# @demo/component-library-angular

Demo Angular component library for testing Gotrino source linking.

This is the Angular version of the demo-component-library, providing the same components with Angular-native APIs.

## Components

### ButtonComponent

Primary interactive element for user actions.

```html
<lib-button variant="primary" size="medium" (clicked)="handleClick()">
  Click me
</lib-button>
```

**Inputs:**
- `variant`: `'primary' | 'secondary' | 'danger' | 'ghost'` (default: `'primary'`)
- `size`: `'small' | 'medium' | 'large'` (default: `'medium'`)
- `disabled`: `boolean` (default: `false`)
- `loading`: `boolean` (default: `false`)
- `type`: `'button' | 'submit' | 'reset'` (default: `'button'`)
- `ariaLabel`: `string` (optional)

**Outputs:**
- `clicked`: `EventEmitter<MouseEvent>`
- `mouseEntered`: `EventEmitter<MouseEvent>`
- `mouseLeft`: `EventEmitter<MouseEvent>`

### CardComponent

A data-display component that groups related information.

```html
<lib-card>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</lib-card>
```

**Inputs:**
- `testId`: `string` (default: `'card'`)

### InputFieldComponent

A form input component with label, error state, and accessibility support.

```html
<lib-input-field
  id="email"
  name="email"
  type="email"
  label="Email Address"
  [required]="true"
  [(ngModel)]="email"
  [error]="emailError"
></lib-input-field>
```

**Inputs:**
- `id`: `string` (required)
- `name`: `string` (required)
- `type`: `'text' | 'email' | 'password' | 'number' | 'tel' | 'url'` (default: `'text'`)
- `placeholder`: `string`
- `label`: `string`
- `error`: `string`
- `disabled`: `boolean` (default: `false`)
- `required`: `boolean` (default: `false`)

**Outputs:**
- `blurred`: `EventEmitter<FocusEvent>`
- `focused`: `EventEmitter<FocusEvent>`

**Note:** Implements `ControlValueAccessor` for use with Angular forms.

### TestBlockComponent

A colored rectangle component for testing purposes.

```html
<lib-test-block state="default"></lib-test-block>
<lib-test-block state="inactive"></lib-test-block>
```

**Inputs:**
- `state`: `'default' | 'inactive'` (default: `'default'`)
- `testId`: `string` (default: `'testBlock'`)

## Installation

```bash
npm install @demo/component-library-angular
# or
yarn add @demo/component-library-angular
```

## Usage

Import the components directly (standalone components):

```typescript
import { ButtonComponent, CardComponent } from '@demo/component-library-angular';

@Component({
  imports: [ButtonComponent, CardComponent],
  // ...
})
export class MyComponent {}
```

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Build library
npm run build
```

## License

MIT
