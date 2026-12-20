import { useLocationTree, type LocationTreeNode } from "../core/ports";

interface Props {
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}

/** The place surface: the location tree as the aggregate (each
 * node with the roll-up count the backend serves), the node's
 * contents as the singular, and the no-location tray standing
 * beside both. Queue items hold no position in the tree. */
export function Place({ selectedNodeId, onSelectNode }: Props) {
  const tree = useLocationTree(selectedNodeId);
  if (!tree.ready) return <p>Import a records pack to open the register.</p>;

  const renderNode = (node: LocationTreeNode): React.ReactNode => (
    <li key={node.id}>
      <button className="linklike" onClick={() => onSelectNode(node.id)}>
        {node.name}
      </button>{" "}
      {node.rollupCount !== null ? `${node.rollupCount} item records` : ""}
      {node.children.length > 0 && (
        <ul className="tree">{node.children.map(renderNode)}</ul>
      )}
    </li>
  );

  return (
    <div>
      <h2>Place: the location tree</h2>
      <div className="columns">
        <section className="panel">
          <h3>Locations</h3>
          <ul className="tree">{tree.roots.map(renderNode)}</ul>
        </section>
        <section className="panel">
          <h3>
            No-location tray: {tree.trayTotal} total ({tree.tray.length} loaded)
          </h3>
          <p>Items the register holds with no location. They hold no position in the tree.</p>
          <ul className="compact">
            {tree.tray.slice(0, 60).map((item) => (
              <li key={String(item.id)}>
                {String(item.canonical_name || item.name_as_written)} ({String(item.id)})
              </li>
            ))}
          </ul>
        </section>
      </div>
      {tree.selectedNode && (
        <section className="panel">
          <h3>{String(tree.selectedNode.name)}: contents ({tree.selectedContents.length})</h3>
          <ul className="compact">
            {tree.selectedContents.map((item) => (
              <li key={String(item.id)}>
                {String(item.canonical_name || item.name_as_written)}: on hand{" "}
                {String(item.qty_on_hand_raw ?? "")}
              </li>
            ))}
            {!tree.selectedContents.length && (
              <li>Nothing is held at this node or below it.</li>
            )}
          </ul>
        </section>
      )}
    </div>
  );
}
