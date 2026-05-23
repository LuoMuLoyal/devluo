<script setup lang="ts">
const route = useRoute()

const value = route.query.node
const target = value === 'os' || value === 'fortress'
  ? `/method/${value}`
  : '/method/fortress'

await navigateTo(target, {
  redirectCode: 301,
})
</script>
