/** Only visibility is shared. Personal details stay in the mounted panel's memory. */
export function useContactPanel() {
  const contactOpen = useState('contact-panel-open', () => false)
  function openContact() { contactOpen.value = true }
  return { contactOpen, openContact }
}
