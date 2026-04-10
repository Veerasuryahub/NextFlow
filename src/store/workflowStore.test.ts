import { describe, it, expect, beforeEach } from 'vitest';
import { useWorkflowStore } from './workflowStore';

describe('WorkflowStore', () => {
  beforeEach(() => {
    // Reset state before each test if using a global store, or we pull fresh instances depending on setup.
    // Zustand stores usually maintain state across module scopes unless explicitly reset.
    useWorkflowStore.setState({ nodes: [], edges: [] });
  });

  it('should initialize with empty nodes and edges', () => {
    const state = useWorkflowStore.getState();
    expect(state.nodes).toEqual([]);
    expect(state.edges).toEqual([]);
  });

  it('should add a new node', () => {
    const newNode = {
      id: 'test-1',
      type: 'textNode',
      position: { x: 0, y: 0 },
      data: { label: 'Test' }
    };

    useWorkflowStore.getState().setNodes([newNode]);
    
    expect(useWorkflowStore.getState().nodes.length).toBe(1);
    expect(useWorkflowStore.getState().nodes[0].id).toBe('test-1');
  });

  it('should update node data correctly', () => {
    const newNode = {
      id: 'test-2',
      type: 'textNode',
      position: { x: 0, y: 0 },
      data: { text: 'Old Text' }
    };

    useWorkflowStore.getState().setNodes([newNode]);
    useWorkflowStore.getState().updateNodeData('test-2', { text: 'New Text' });
    
    const nodes = useWorkflowStore.getState().nodes;
    expect(nodes[0].data.text).toBe('New Text');
  });
});
