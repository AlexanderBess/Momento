import { choosePhotography, type PhotographyChoice } from '#shared/photography'
import type { PhotographyExtraId, PhotographyPackageId } from '~/config/photography'
import { emptyPhotographyConfig, photographyItem, readPhotographyConfig, type PhotographyConfig } from '~/lib/selection'

/** The page draft is hydrated once the cart is ready and discarded when leaving the page. */
export function usePhotographyOrder() {
  const cart = useCart()
  const selectionUi = useSelection()
  const selection = useState<PhotographyConfig>('photography-order', emptyPhotographyConfig)
  const touched = useState('photography-order-touched', () => false)

  function syncFromSelection() {
    if (touched.value) return
    const saved = cart.find('photography')
    selection.value = saved ? readPhotographyConfig(saved.config) : emptyPhotographyConfig()
  }

  function change(config: PhotographyConfig) {
    touched.value = true
    selection.value = config
  }

  const item = computed(() => photographyItem(selection.value))
  const hasSelection = computed(() =>
    Boolean(selection.value.mode || selection.value.package || selection.value.extras.length || selection.value.direction),
  )

  return {
    selection,
    item,
    hasSelection,
    inSelection: computed(() => cart.has('photography')),
    syncFromSelection,
    change,
    choose: (choice: PhotographyChoice) => change(choosePhotography(selection.value, choice)),
    // The retired package section remains available as a legacy component.
    selectPackage: (id: PhotographyPackageId | null) => {
      if (!selection.value.mode) change({ ...selection.value, package: id })
    },
    toggleExtra: (id: PhotographyExtraId) => {
      const config = selection.value
      const extras = config.extras.includes(id) ? config.extras.filter(extra => extra !== id) : [...config.extras, id]
      change({ ...config, extras })
    },
    addToSelection: async () => {
      const outcome = await selectionUi.addToSelection(item.value, 'Фотосъёмка')
      if (outcome !== 'cancelled') touched.value = false
      return outcome
    },
    submit: () => selectionUi.submitWith(item.value),
    submitWith: (beforeNavigation: () => void | Promise<void>) => selectionUi.submitWith(item.value, beforeNavigation),
    reset: () => {
      touched.value = false
      selection.value = emptyPhotographyConfig()
    },
  }
}
