<script setup lang="ts">
const route = useRoute()

const value = route.query.node
const target = value === 'evolution' || value === 'archive' || value === 'luminous'
  ? `/projects/${value}`
  : '/projects/luminous'

await navigateTo(target, {
  redirectCode: 301,
})
</script>
